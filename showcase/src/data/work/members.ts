import type { Member } from "./types";

/**
 * Pool de membros compartilhado entre projetos, tarefas e a barra lateral de detalhes.
 * Os avatares são iniciais (sem fotos), então só nome e cargo importam.
 */
export const MEMBERS: readonly Member[] = [
  { id: "ava-brooks", name: "Kael Leal", role: "UI/UX Designer" },
  { id: "liam-carter", name: "Miguel Moura", role: "Frontend Developer" },
  { id: "sophia-lee", name: "Denis Moura", role: "Project Manager" },
  { id: "noah-kim", name: "Eva Farias", role: "Backend Developer" },
  { id: "emma-watson", name: "Tomas Pacheco", role: "QA Engineer" },
  { id: "james-nolan", name: "Gael Moura", role: "DevOps Engineer" },
  { id: "olivia-reed", name: "Raul Moura", role: "Product Owner" },
  { id: "daniel-craig", name: "Gael Pacheco", role: "Data Scientist" },
  { id: "nina-bryant", name: "Anita Pacheco", role: "Content Strategist" },
  { id: "daniel-west", name: "Pia Moura", role: "Support Lead" },
  { id: "sophie-allen", name: "Miguel Pacheco", role: "Customer Success" },
  { id: "ethan-moore", name: "Ines Pacheco", role: "Solutions Architect" },
];

const MEMBERS_BY_ID: ReadonlyMap<string, Member> = new Map(MEMBERS.map((member) => [member.id, member]));

/** Resolve ids para nomes, ignorando ids desconhecidos. */
export function memberNames(ids: readonly string[]): string[] {
  return ids.flatMap((id) => {
    const member = MEMBERS_BY_ID.get(id);
    return member ? [member.name] : [];
  });
}

/** Os oito primeiros membros formam o time padrão dos detalhes de projeto/tarefa. */
export const PROJECT_TEAM: readonly Member[] = MEMBERS.slice(0, 8);
