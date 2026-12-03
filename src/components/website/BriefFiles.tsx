import { FileImage, FileText, FolderOpen } from "lucide-react";
import type { ServiceKind } from "@/data/service-landings";

const files = {
  website: [["Project photos", "Images"], ["Brand assets", "Logo & colours"], ["Studio details", "Services & story"]],
  rendering: [["Floor plan", "Drawings"], ["Material board", "References"], ["Required views", "Project notes"]],
  drawings: [["Site dimensions", "Measurements"], ["Approved layout", "Design files"], ["Drawing list", "Required sheets"]],
  boq: [["Working drawings", "Project files"], ["Specifications", "Items & finishes"], ["Pricing inputs", "Agreed rates"]],
  walkthrough: [["Available 3D files", "Source model"], ["Camera brief", "Rooms & route"], ["Design references", "Materials & views"]],
};

export default function BriefFiles({ kind }: { kind: ServiceKind }) {
  return <div className="brief-files-board"><div className="brief-files-heading"><FolderOpen size={22}/><h3>Your project folder</h3></div><div className="brief-file-list">{files[kind].map(([name,type],index) => <div key={name}><span>{index === 1 ? <FileImage size={23} strokeWidth={1.5}/> : <FileText size={23} strokeWidth={1.5}/>}</span><div><strong>{name}</strong><span>{type}</span></div></div>)}</div><p>Examples of useful project inputs.</p></div>;
}
