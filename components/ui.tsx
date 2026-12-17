import {ReactNode} from "react";
export const Words=({text}:{text:string;go?:boolean})=><>{text}</>;
export const Magnetic=({href,children}:{href:string;children:ReactNode})=><a href={href} className="btn btn-big">{children}</a>;
export const Tilt=({children,className=""}:{children:ReactNode;className?:string})=><div className={"relative overflow-hidden "+className}>{children}</div>;
