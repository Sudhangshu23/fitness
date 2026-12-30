import {useState,useCallback,useEffect} from 'react';
import {Header,Hero,About} from './components/Top';import {Services,Programs,Trainers,Pricing,Gallery,Testimonials,Video,FAQ} from './components/Body';import {Contact,CTA,Footer} from './components/Bottom';
import {Img,Modal} from './components/ui';import {img,P} from './data';
const VIDEO_URL=''; // e.g. '/tour.mp4' placed in public/
const tour=[P.gym,P.machines,P.weights,P.cardio,P.group];
function Tour(){const[i,set]=useState(0);useEffect(()=>{const t=setInterval(()=>set(x=>(x+1)%tour.length),2500);return()=>clearInterval(t)},[]);return VIDEO_URL?<video src={VIDEO_URL} controls autoPlay className="w-full"/>:<Img key={i} src={img(tour[i],1200)} alt="Gym tour photo" className="h-80 w-full rounded-2xl"/>}
export default function App(){const[modal,set]=useState(null);const[interest,setInterest]=useState('General enquiry');const close=useCallback(()=>set(null),[]);
const pick=t=>{setInterest(t);document.getElementById('contact').scrollIntoView()};const watch=()=>set({title:'Gym tour',body:<Tour/>});
return<><Header/><main><Hero watch={watch}/><About watch={watch}/><Services pick={pick}/><Programs pick={pick}/><Trainers/><Pricing pick={pick}/><Gallery open={(t,p)=>set({title:t,body:<Img src={img(p,1400)} alt={t} className="w-full rounded-2xl"/>})}/><Testimonials/><Video watch={watch}/><FAQ/><Contact interest={interest} setInterest={setInterest}/><CTA pick={pick}/></main><Footer/>{modal&&<Modal title={modal.title} onClose={close}>{modal.body}</Modal>}</>}
