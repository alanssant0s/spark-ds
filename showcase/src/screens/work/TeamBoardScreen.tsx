import { useState } from "react";
import { Button, Modal, TextArea, TextField } from "@ds";
import { Icon } from "@/components/Icon";
import { TEAM_CARDS, type TeamCard } from "@/data/work/teams";
import { TeamCardView } from "./parts/TeamCardView";
import { moveBefore } from "./parts/moveItem";
import { useDragAndDrop } from "./parts/useDragAndDrop";

const NEW_TEAM_DEFAULTS = {
  badge: "New",
  badgeTone: "primary",
  totalMembers: 1,
  visibleMembers: 1,
  progress: 0,
  progressLabel: "Status of current project",
  updated: "just now",
} as const satisfies Partial<TeamCard>;

export default function TeamBoardScreen() {
  const [teams, setTeams] = useState<readonly TeamCard[]>(TEAM_CARDS);
  const [adding, setAdding] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const dnd = useDragAndDrop();

  const closeModal = () => {
    setAdding(false);
    setName("");
    setDescription("");
  };

  const addTeam = () => {
    if (!name.trim()) return;
    setTeams((current) => [
      ...current,
      { ...NEW_TEAM_DEFAULTS, id: `team-new-${current.length + 1}`, name: name.trim(), description: description.trim(), rank: current.length + 1 },
    ]);
    closeModal();
  };

  return (
    <div>
      <div className="my-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h4 className="mb-1.25 text-base font-bold text-ds-ink">Manage Teams</h4>
          <p className="font-ds-text text-ds-body text-ds-ink-muted-48">Assign roles to streamline teamwork and secure access.</p>
        </div>
        <Button className="bg-ds-success! hover:bg-ds-success!" onClick={() => setAdding(true)}>
          <Icon name="tabler:plus" className="me-1.5 inline size-4" />
          Add New Team
        </Button>
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {teams.map((team, index) => (
          <TeamCardView
            key={team.id}
            team={team}
            index={index}
            dragging={dnd.draggingId === team.id}
            dropTarget={dnd.overId === team.id && dnd.draggingId !== team.id}
            dragHandlers={dnd.dragHandlers(team.id)}
            dropHandlers={dnd.dropHandlers(team.id, (draggedId) => setTeams((current) => moveBefore(current, draggedId, team.id)))}
            onDelete={(id) => setTeams((current) => current.filter((item) => item.id !== id))}
          />
        ))}
      </div>

      <Modal
        open={adding}
        onClose={closeModal}
        title="Add New Team"
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="pearl" size="sm" onClick={closeModal}>
              Cancel
            </Button>
            <Button size="sm" disabled={!name.trim()} onClick={addTeam}>
              Add Team
            </Button>
          </div>
        }
      >
        <div className="grid gap-4">
          <TextField label="Team name" value={name} onChange={(event) => setName(event.target.value)} />
          <TextArea label="Description" value={description} onChange={(event) => setDescription(event.target.value)} />
        </div>
      </Modal>
    </div>
  );
}
