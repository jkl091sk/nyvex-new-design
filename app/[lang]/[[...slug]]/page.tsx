import {C,LANGS,Lang,SITE,SLUGS} from "../../../lib/content";
import Pages from "../../../components/Pages";
export const dynamicParams=false;
export const generateStaticParams=()=>LANGS.flatMap(lang=>SLUGS.map(s=>({lang,slug:s?s.split("/"):[]})));
const name=(l:Lang,s:string)=>{const c=C[l];return s===""?"Dmitriy Savva — "+c.role:s==="privacy-policy"?c.priv:s.startsWith("projects/")?c.projects.find(p=>"projects/"+p.slug===s)!.title:c.nav[["","projects","about","services","contact"].indexOf(s)]};
export async function generateMetadata({params}:{params:Promise<{lang:string;slug?:string[]}>}){const {lang,slug=[]}=await params,s=slug.join("/"),u=(l:string)=>`${SITE}/${l}/${s&&s+"/"}`;
 return {title:name(lang as Lang,s)+" | NYVEX",description:C[lang as Lang].intro,alternates:{canonical:u(lang),languages:{en:u("en"),uk:u("ua")}},openGraph:{title:name(lang as Lang,s)+" | NYVEX",description:C[lang as Lang].intro,url:u(lang),siteName:"NYVEX",images:[`${SITE}/og/nyvex-social.png`]}}}
export default async function Page({params}:{params:Promise<{lang:string;slug?:string[]}>}){const {lang,slug=[]}=await params;return <Pages l={lang as Lang} slug={slug.join("/")}/>}
