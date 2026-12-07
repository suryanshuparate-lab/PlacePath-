import { useEffect, useState } from 'react';
import { Storage } from '../utils/storage';

const isoIn = days => { const d = new Date(); d.setDate(d.getDate()+days); return d.toISOString().slice(0,10) };

const demo = () => ({
 profile:{name:'Arjun Mehta',college:'National Institute of Technology',branch:'Computer Science',graduation:'2027',targetRole:'Software Engineer',weeklyTarget:25,preferences:['DSA','Aptitude','Mock Interviews']},
 interviews:[
  {id:'i1',company:'Microsoft',role:'Software Engineer',date:isoIn(3),time:'10:30',rounds:'Technical + HR',description:'DSA, system design and culture interview.',eligibility:'CGPA 7.5+',status:'Shortlisted'},
  {id:'i2',company:'Amazon',role:'SDE Intern',date:isoIn(8),time:'09:00',rounds:'Online Assessment',description:'Coding and debugging assessment.',eligibility:'2027 batch',status:'Assessment'},
  {id:'i3',company:'Accenture',role:'Associate Software Engineer',date:isoIn(-4),time:'14:00',rounds:'HR',description:'Communication and fitment interview.',eligibility:'All branches',status:'Selected'}
 ],
 sessions:[
  {id:'s1',subject:'Dynamic Programming',date:isoIn(0),duration:3,completed:true,notes:'Knapsack and LIS patterns'},
  {id:'s2',subject:'Aptitude',date:isoIn(1),duration:2,completed:false,notes:'Time and work'},
  {id:'s3',subject:'Graphs',date:isoIn(2),duration:3.5,completed:false,notes:'DFS, BFS and shortest path'},
  {id:'s4',subject:'Mock Interview',date:isoIn(-2),duration:2.5,completed:true,notes:'System design fundamentals'}
 ],
 quizzes:[
  {id:'q1',name:'DSA Fundamentals',subject:'Data Structures',date:isoIn(2),time:'16:00',duration:60,platform:'LeetCode',link:'',total:100,obtained:82,status:'Completed'},
  {id:'q2',name:'Quantitative Aptitude',subject:'Aptitude',date:isoIn(4),time:'11:00',duration:45,platform:'GeeksforGeeks',link:'',total:50,obtained:38,status:'Completed'},
  {id:'q3',name:'DBMS Concepts',subject:'DBMS',date:isoIn(6),time:'15:30',duration:90,platform:'PrepInsta',link:'',total:75,obtained:null,status:'Upcoming'}
 ],
 resume:{personal:true,education:true,skills:true,projects:true,certifications:false,reviewed:false,finalized:false,summary:'Computer Science undergraduate focused on scalable software solutions.',data:{name:'Arjun Mehta',email:'arjun@example.com',phone:'+91 98765 43210',skills:'Java, Python, React, SQL',projects:'PlacePath – Placement tracker app',education:'B.Tech CSE — NIT — 2027',certifications:'AWS Cloud Practitioner',achievements:'Hackathon finalist'}},
 practices:[
  {id:'p1',title:'Two Sum to Sliding Window',category:'Data Structures and Algorithms',difficulty:'Medium',deadline:isoIn(2),duration:2,completed:true,note:'Solved 12 problems'},
  {id:'p2',title:'Mock technical interview',category:'Mock Interviews',difficulty:'Hard',deadline:isoIn(4),duration:1.5,completed:false,note:'Practice STAR method'},
  {id:'p3',title:'Logical reasoning set',category:'Logical Reasoning',difficulty:'Easy',deadline:isoIn(-1),duration:1,completed:false,note:'Blood relations and puzzles'}
 ],
 cohorts:[{id:'c1',name:'Crack SDE 2027',target:30,members:['Arjun','Priya','Rahul'],goal:'Complete 100 DSA problems by month end',sessions:[{id:'cs1',name:'Weekend DSA Sprint',date:isoIn(5),members:3,progress:62}]}]
});

export function usePlacePath(){
 const [data,setData]=useState(null);
 useEffect(()=>{ if(!Storage.read('initialized',false)){ const d=demo(); Object.entries(d).forEach(([k,v])=>Storage.save(k,v)); Storage.save('initialized',true); setData(d)} else {const d={}; ['profile','interviews','sessions','quizzes','resume','practices','cohorts'].forEach(k=>d[k]=Storage.read(k,k==='profile'?{}:[])); setData(d)} },[]);
 const set=(key,value)=>{const next=typeof value==='function'?value(data[key]):value; Storage.save(key,next); setData(prev=>({...prev,[key]:next}))};
 const reset=()=>{Storage.reset();const d=demo();Object.entries(d).forEach(([k,v])=>Storage.save(k,v));Storage.save('initialized',true);setData(d)};
 return {data,set,reset};
}
