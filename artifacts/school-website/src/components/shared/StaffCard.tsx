import { Mail } from "lucide-react";
import type { StaffMember } from "@workspace/api-client-react";

const DEPT_COLORS: Record<string, string> = {
  Drejtori: "bg-amber-100 text-amber-800",
  Matematikë: "bg-blue-100 text-blue-800",
  "Gjuhë-Letërsi": "bg-violet-100 text-violet-800",
  Shkenca: "bg-emerald-100 text-emerald-800",
  "Gjuhë e Huaj": "bg-sky-100 text-sky-800",
  Arte: "bg-pink-100 text-pink-800",
  "Edukim Fizik": "bg-orange-100 text-orange-800",
};

export function StaffCard({ member }: { member: StaffMember }) {
  const avatarUrl =
    member.photoUrl ||
    `https://ui-avatars.com/api/?name=${encodeURIComponent(member.name)}&background=1a3a6b&color=fff&size=512&font-size=0.33`;

  const deptClass = DEPT_COLORS[member.department] || "bg-muted text-muted-foreground";

  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-border/50 shadow-sm hover:shadow-xl hover:shadow-black/8 hover:-translate-y-1.5 transition-all duration-400 group flex flex-col">
      <div className="relative aspect-[4/3] overflow-hidden bg-muted/20">
        <img
          src={avatarUrl}
          alt={member.name}
          className="w-full h-full object-cover object-top transition-transform duration-600 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a192f]/80 via-[#0a192f]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

        {member.email && (
          <a
            href={`mailto:${member.email}`}
            className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap inline-flex items-center gap-2 px-5 py-2.5 bg-accent text-[#0a192f] rounded-full font-bold text-sm opacity-0 group-hover:opacity-100 translate-y-3 group-hover:translate-y-0 transition-all duration-300 shadow-lg z-10 hover:bg-white"
            onClick={(e) => e.stopPropagation()}
          >
            <Mail size={14} />
            Kontakto
          </a>
        )}
      </div>

      <div className="p-5 flex flex-col flex-grow">
        <div className="flex items-center justify-between mb-2">
          <span className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${deptClass}`}>
            {member.department}
          </span>
          {member.yearsExperience && (
            <span className="text-[11px] text-muted-foreground font-medium">
              {member.yearsExperience} vite
            </span>
          )}
        </div>
        <h3 className="font-display font-bold text-lg text-foreground mb-0.5 group-hover:text-primary transition-colors leading-tight">
          {member.name}
        </h3>
        <p className="text-muted-foreground text-sm font-medium">{member.role}</p>
      </div>
    </div>
  );
}
