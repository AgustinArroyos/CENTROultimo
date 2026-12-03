import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { obtenerCatalogo } from '../services/catalogo';
export const CatalogoContext = createContext(null);
export function useCatalogoProvider() {
 const [cursos,setCursos]=useState([]); const [loading,setLoading]=useState(true); const [error,setError]=useState(false); const [revision,setRevision]=useState(0);
 const recargar=useCallback(()=>setRevision(v=>v+1),[]);
 useEffect(()=>{ const controller=new AbortController(); setLoading(true); setError(false); obtenerCatalogo(controller.signal).then(setCursos).catch(e=>{if(e.name!=='AbortError')setError(true);}).finally(()=>{if(!controller.signal.aborted)setLoading(false);}); return ()=>controller.abort(); },[revision]);
 useEffect(()=>{ const foco=()=>{if(document.visibilityState==='visible')recargar();}; document.addEventListener('visibilitychange',foco); return ()=>document.removeEventListener('visibilitychange',foco); },[recargar]);
 return {cursos,loading,error,recargar};
}
export const useCatalogo = () => useContext(CatalogoContext);
