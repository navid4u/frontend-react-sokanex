import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
export default function SupportLauncherPage(){const navigate=useNavigate();useEffect(()=>{navigate('/dashboard',{replace:true});window.setTimeout(()=>window.dispatchEvent(new CustomEvent('sokanex:support-open')),0)},[navigate]);return <div className="page"><div className="dashboard-loader"><i/></div></div>}
