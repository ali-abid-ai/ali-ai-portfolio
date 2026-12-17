/* Cognivara Applied AI Workbench
   Local-only educational demos: minimax/alpha-beta, sigmoid neuron, TF-IDF. */
(function(){
'use strict';
const $=id=>document.getElementById(id);
if(!$('treeInputs')) return;

const leafIds=['leaf0','leaf1','leaf2','leaf3','leaf4','leaf5','leaf6','leaf7'];
const initialLeaves=[3,5,6,9,1,2,0,-1];

function minimax(values,prune){
  let visited=0,pruned=0;
  function minNode(start,end,alpha,beta){
    let best=Infinity;
    for(let i=start;i<end;i++){
      visited++;
      best=Math.min(best,values[i]);
      beta=Math.min(beta,best);
      if(prune&&beta<=alpha){pruned+=end-i-1;break;}
    }
    return best;
  }
  let root=-Infinity,alpha=-Infinity;
  for(let branch=0;branch<2;branch++){
    root=Math.max(root,minNode(branch*4,branch*4+4,alpha,Infinity));
    alpha=Math.max(alpha,root);
  }
  return {root,visited,pruned};
}

function renderTree(){
  const values=leafIds.map(id=>Number($(id).value)||0);
  const full=minimax(values,false),cut=minimax(values,true);
  const enabled=$('treePrune').checked;
  $('treeMini').textContent=full.root;
  $('treeAB').textContent=cut.root;
  $('treeSaved').textContent=enabled?(cut.pruned+' / '+full.visited+' leaves'):'off';
  $('treeVisual').innerHTML=
    '<div class="tree-node tree-root">MAX · '+full.root+'<small>best root value</small></div>'+
    '<div class="tree-parents">'+
      '<div class="tree-node">MIN · '+Math.min.apply(null,values.slice(0,4))+'<small>left subtree</small></div>'+
      '<div class="tree-node">MIN · '+Math.min.apply(null,values.slice(4,8))+'<small>right subtree</small></div>'+
    '</div><div class="tree-leaves">'+values.map((v,i)=>
      '<div class="tree-node">L'+(i+1)+' · '+v+'<small>leaf utility</small></div>'
    ).join('')+'</div>';
  $('treeExplain').textContent=
    'Both methods return '+full.root+'. Alpha-beta evaluates '+cut.visited+
    ' leaves instead of '+full.visited+'; '+cut.pruned+
    ' leaf evaluation(s) are skipped in this left-to-right traversal. The chosen minimax value does not change.';
}

$('treeInputs').innerHTML=initialLeaves.map((v,i)=>
  '<label>Leaf '+(i+1)+'<input id="leaf'+i+'" type="number" min="-20" max="20" step="1" value="'+v+'"></label>'
).join('');
leafIds.forEach(id=>$(id).addEventListener('input',renderTree));
$('treePrune').addEventListener('change',renderTree);
renderTree();

const neuronIds=['nnX1','nnX2','nnW1','nnW2','nnBias','nnThreshold'];
function renderNeuron(){
  const values={};
  neuronIds.forEach(id=>values[id]=Number($(id).value));
  const z=values.nnX1*values.nnW1+values.nnX2*values.nnW2+values.nnBias;
  const probability=1/(1+Math.exp(-z));
  const positive=probability>=values.nnThreshold;
  const fmt=x=>x.toFixed(2);
  neuronIds.forEach(id=>$(id+'v').textContent=fmt(values[id]));
  $('nnZ').textContent=fmt(z);
  $('nnProb').textContent=fmt(probability*100)+'%';
  $('nnDecision').textContent=positive?'Positive':'Negative';
  $('nnClass').textContent=positive?'CLASS 1':'CLASS 0';
  $('nnExplain').textContent='z = w₁x₁ + w₂x₂ + b = '+fmt(z)+
    '. Sigmoid(z) = '+fmt(probability)+'. Threshold = '+fmt(values.nnThreshold)+
    '. Changing the threshold changes the class decision, not the underlying score.';
}
neuronIds.forEach(id=>$(id).addEventListener('input',renderNeuron));
renderNeuron();

const defaultA='Artificial intelligence learns patterns from data. Search algorithms explore possible solutions.';
const defaultB='Machine learning finds patterns in data. Language models process text.';
const tokenize=value=>(value.toLowerCase().match(/[a-z0-9]+/g)||[]).filter(word=>word.length>1);

function compareDocuments(){
  const a=tokenize($('textDocA').value);
  const b=tokenize($('textDocB').value);
  const docs=[a,b];
  const vocabulary=Array.from(new Set(a.concat(b)));
  const documentFrequency={};
  vocabulary.forEach(term=>{
    documentFrequency[term]=docs.filter(doc=>doc.includes(term)).length;
  });
  const vectors=docs.map(doc=>{
    const counts={};
    doc.forEach(term=>counts[term]=(counts[term]||0)+1);
    return vocabulary.map(term=>
      ((counts[term]||0)/Math.max(1,doc.length))*
      (Math.log((1+docs.length)/(1+documentFrequency[term]))+1)
    );
  });
  const dot=vectors[0].reduce((sum,value,index)=>sum+value*vectors[1][index],0);
  const norm=vector=>Math.sqrt(vector.reduce((sum,value)=>sum+value*value,0));
  const denominator=norm(vectors[0])*norm(vectors[1]);
  const similarity=denominator?dot/denominator:0;
  const shared=vocabulary.map((term,index)=>({
    term:term,weight:vectors[0][index]*vectors[1][index]
  })).filter(item=>item.weight>0).sort((x,y)=>y.weight-x.weight).slice(0,8);

  $('textCos').textContent=similarity.toFixed(3);
  $('textTerms').textContent=shared.length;
  $('textVocab').textContent=vocabulary.length;
  $('textTermResults').innerHTML=shared.length?
    'Strongest shared weighted terms: '+shared.map(item=>
      '<span class="term-chip">'+item.term+' · '+item.weight.toFixed(3)+'</span>'
    ).join(''):
    'No shared terms found. Try adding some overlapping words.';
  $('textExplain').textContent='Similarity '+similarity.toFixed(3)+
    ' is computed from TF-IDF vectors. It measures lexical overlap, not meaning, context or factual agreement.';
}

$('runTextCompare').addEventListener('click',compareDocuments);
$('resetTextCompare').addEventListener('click',()=>{
  $('textDocA').value=defaultA;
  $('textDocB').value=defaultB;
  compareDocuments();
});
compareDocuments();

const cspNodes=['A','B','C','D','E','F','G'];
const cspEdges=[['A','B'],['A','C'],['B','C'],['B','D'],['C','D'],['C','E'],['D','E'],['D','F'],['E','F'],['E','G'],['F','G']];
const cspPositions={A:[42,68],B:[120,35],C:[120,105],D:[205,35],E:[205,105],F:[290,35],G:[290,105]};
const cspPalette=['#0b8a7f','#e2a13a','#d9577f','#547bb5'];
let cspSolution=null;
function paintCsp(solution){
 const lines=cspEdges.map(edge=>'<line x1="'+cspPositions[edge[0]][0]+'" y1="'+cspPositions[edge[0]][1]+'" x2="'+cspPositions[edge[1]][0]+'" y2="'+cspPositions[edge[1]][1]+'"></line>').join('');
 const nodes=cspNodes.map(node=>'<circle cx="'+cspPositions[node][0]+'" cy="'+cspPositions[node][1]+'" r="19" fill="'+(solution&&solution[node]!==undefined?cspPalette[solution[node]]:'#8796a5')+'"></circle><text x="'+cspPositions[node][0]+'" y="'+cspPositions[node][1]+'">'+node+'</text>').join('');
 $('cspGraph').innerHTML='<svg viewBox="0 0 335 145" role="img" aria-label="Seven-region constraint graph">'+lines+nodes+'</svg>';
}
function solveCsp(){
 const count=Number($('cspColors').value),colours=Array.from({length:count},(_,i)=>i);
 const neighbours=Object.fromEntries(cspNodes.map(node=>[node,[]]));
 cspEdges.forEach(([a,b])=>{neighbours[a].push(b);neighbours[b].push(a)});
 let attempts=0,backtracks=0;
 function domain(node,assignment){return colours.filter(colour=>neighbours[node].every(other=>assignment[other]!==colour))}
 function search(assignment){
  if(Object.keys(assignment).length===cspNodes.length)return {...assignment};
  const unassigned=cspNodes.filter(node=>assignment[node]===undefined).map(node=>({node,values:domain(node,assignment)})).sort((a,b)=>a.values.length-b.values.length||cspNodes.indexOf(a.node)-cspNodes.indexOf(b.node));
  const chosen=unassigned[0];
  if(!chosen||chosen.values.length===0){backtracks++;return null}
  for(const colour of chosen.values){
   attempts++;assignment[chosen.node]=colour;
   const forwardOk=cspNodes.filter(node=>assignment[node]===undefined).every(node=>domain(node,assignment).length>0);
   const result=forwardOk?search(assignment):null;
   if(result)return result;
   delete assignment[chosen.node];
  }
  backtracks++;return null;
 }
 cspSolution=search({});
 paintCsp(cspSolution);
 $('cspAssigned').textContent=cspSolution?Object.keys(cspSolution).length+' / 7':'0 / 7';
 $('cspAttempts').textContent=attempts;
 $('cspBacktracks').textContent=backtracks;
 $('cspExplain').textContent=cspSolution?
  'A valid assignment was found using '+count+' colours. Every connected pair has different colours. MRV selected the most constrained unassigned region first; forward checking rejected choices that left a neighbour with no legal colour.':
  'No valid assignment exists with '+count+' colours for this graph. The solver exhausted the available assignments and backtracked instead of returning an invalid colouring.';
}
$('solveCsp').addEventListener('click',solveCsp);
$('resetCsp').addEventListener('click',()=>{cspSolution=null;paintCsp(null);$('cspAssigned').textContent='—';$('cspAttempts').textContent='—';$('cspBacktracks').textContent='—';$('cspExplain').textContent='Choose a palette and solve. Two colours are insufficient for this graph.'});
paintCsp(null);
})();