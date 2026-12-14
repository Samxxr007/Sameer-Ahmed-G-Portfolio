import { Code2, Cpu, Terminal } from "lucide-react";

// Three small compositor-friendly layers, no canvas, blur or scroll listener.
export default function MobileBackground() {
    return <div className="mobile-static-background" aria-hidden="true">
        <Code2 className="mobile-ambient-icon mobile-ambient-icon--code" size={30} strokeWidth={1.35}/>
        <Terminal className="mobile-ambient-icon mobile-ambient-icon--terminal" size={32} strokeWidth={1.35}/>
        <Cpu className="mobile-ambient-icon mobile-ambient-icon--cpu" size={33} strokeWidth={1.35}/>
    </div>;
}
