import "../globals.css";
import "@fontsource/manrope/300.css";import "@fontsource/manrope/500.css";import "@fontsource/unbounded/400.css";
import {LANGS,Lang} from "../../lib/content";
import FX from "../../components/FX";
import Header from "../../components/Header";
export const dynamicParams=false;
export const generateStaticParams=()=>LANGS.map(lang=>({lang}));
export default async function Layout({children,params}:{children:React.ReactNode;params:Promise<{lang:string}>}){const {lang}=await params;
 return <html lang={lang==="ua"?"uk":"en"}><head><script dangerouslySetInnerHTML={{__html:"document.documentElement.classList.add('js')"}}/></head><body id="top"><FX/><Header l={lang as Lang}/>{children}</body></html>}
