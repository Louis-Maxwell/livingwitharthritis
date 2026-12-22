import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import technical from "@/data/priorityPageTechnical.json";
export default function PriorityTechnicalSchema() {
 const {pathname}=useLocation();
 useEffect(()=>{
  const data=(technical as Record<string,{title:string;updatedAt:string}>)[pathname];
  if(!data)return;
  const script=document.createElement("script");script.type="application/ld+json";script.id="priority-technical-page";
  script.text=JSON.stringify({"@context":"https://schema.org","@type":pathname.includes("pip-evidence")?"WebPage":"MedicalWebPage","@id":`https://livingwitharthritis.org.uk${pathname}#webpage`,url:`https://livingwitharthritis.org.uk${pathname}`,name:data.title,dateModified:data.updatedAt,inLanguage:"en-GB",publisher:{"@id":"https://livingwitharthritis.org.uk/#organization"},isPartOf:{"@id":"https://livingwitharthritis.org.uk/#website"}});
  document.head.appendChild(script);return()=>script.remove();
 },[pathname]);return null;
}
