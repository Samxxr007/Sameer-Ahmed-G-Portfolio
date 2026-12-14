import {useState,useEffect} from "react";
const query="(max-width: 1023px), (pointer: coarse), (prefers-reduced-motion: reduce)";
export default function useLightMotion(){const [light,setLight]=useState(()=>typeof window!=="undefined"&&window.matchMedia(query).matches);useEffect(()=>{const m=window.matchMedia(query),update=()=>setLight(m.matches);update();m.addEventListener("change",update);return()=>m.removeEventListener("change",update)},[]);return light}
