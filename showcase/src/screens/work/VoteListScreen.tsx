import { useMemo, useState, type ReactNode } from "react";
import { Button, Card, EmptyState, Modal, TextArea, TextField } from "@ds";
import { MemberAvatar } from "./parts/MemberAvatar";
import { Icon } from "@/components/Icon";
import { VOTE_SORT_OPTIONS, VOTE_STATUS_OPTIONS, VOTE_TOPICS, type UserVote, type VoteTopic } from "@/data/work/votes";
import { FilterSelect } from "./parts/FilterSelect";
import { SearchBox } from "./parts/SearchBox";
import { ToneBadge } from "./parts/ToneBadge";
import { VoteControl } from "./parts/VoteControl";

/** Item de metadados com ícone à esquerda (data, tag, comentários, prazo, votos, status). */
function MetaItem({ icon, children }: { icon: string; children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1">
      <Icon name={icon} className="size-3.5" />
      {children}
    </span>
  );
}

type Direction = Exclude<UserVote, null>;

const NEW_TOPIC_AUTHOR = "You";
const NEW_TOPIC_TAG = "General";
const NEW_TOPIC_ENDS_IN = "7 days";

const scoreDelta = (vote: UserVote): number => (vote === "up" ? 1 : vote === "down" ? -1 : 0);

/** Pontuação exibida: a base do tema já inclui o voto inicial, então só soma a diferença. */
const displayScore = (topic: VoteTopic, current: UserVote) => topic.score + scoreDelta(current) - scoreDelta(topic.userVote);

const SORTERS: Record<string, (a: VoteTopic, b: VoteTopic) => number> = {
  Latest: (a, b) => Date.parse(b.posted) - Date.parse(a.posted),
  Popular: (a, b) => b.comments - a.comments,
  "Low Votes": (a, b) => a.votes - b.votes,
  "High Votes": (a, b) => b.votes - a.votes,
};

function matchesStatus(filter: string, topic: VoteTopic, current: UserVote): boolean {
  switch (filter) {
    case "Voted":
      return current !== null;
    case "Not Voted":
      return current === null;
    case "Pending":
      return topic.status === "Ending Soon";
    default:
      return false; // "Disqualified": o tema não tem tópicos nesse estado.
  }
}

export default function VoteListScreen() {
  const [topics, setTopics] = useState<readonly VoteTopic[]>(VOTE_TOPICS);
  const [votes, setVotes] = useState<Record<string, UserVote>>(() => Object.fromEntries(VOTE_TOPICS.map((topic) => [topic.id, topic.userVote])));
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [adding, setAdding] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const filtered = topics.filter(
      (topic) =>
        (!needle || `${topic.title} ${topic.description} ${topic.author} ${topic.tag}`.toLowerCase().includes(needle)) &&
        (!statusFilter || matchesStatus(statusFilter, topic, votes[topic.id] ?? null)),
    );
    const sorter = SORTERS[sort];
    return sorter ? [...filtered].sort(sorter) : filtered;
  }, [topics, votes, query, sort, statusFilter]);

  const vote = (id: string, direction: Direction) =>
    setVotes((current) => ({ ...current, [id]: current[id] === direction ? null : direction }));

  const closeModal = () => {
    setAdding(false);
    setTitle("");
    setDescription("");
  };

  const addTopic = () => {
    if (!title.trim()) return;
    setTopics((current) => [
      {
        id: `vote-new-${current.length + 1}`,
        score: 0,
        title: title.trim(),
        description: description.trim(),
        author: NEW_TOPIC_AUTHOR,
        posted: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
        tag: NEW_TOPIC_TAG,
        comments: 0,
        endsIn: NEW_TOPIC_ENDS_IN,
        votes: 0,
        status: "Open",
        statusTone: "success",
        userVote: null,
      },
      ...current,
    ]);
    closeModal();
  };

  return (
    <Card
      flush
      title={<SearchBox placeholder="Search topics..." value={query} onChange={setQuery} />}
      actions={
        <>
          <span className="me-2.5 font-ds-text text-ds-body font-semibold text-ds-ink">Filter By:</span>
          <FilterSelect icon="tabler:filter-2" placeholder="Sort By" options={VOTE_SORT_OPTIONS} value={sort} onChange={setSort} className="w-37.25" />
          <FilterSelect icon="tabler:circle-check" placeholder="Vote Status" options={VOTE_STATUS_OPTIONS} value={statusFilter} onChange={setStatusFilter} className="w-38.5" />
          <Button className="bg-ds-success! hover:bg-ds-success!" onClick={() => setAdding(true)}>
            Add New Topics
          </Button>
        </>
      }
    >
      {visible.length === 0 ? (
        <EmptyState title="No topics found" description="Try a different search or filter." />
      ) : (
        <ul>
          {visible.map((topic) => {
            const current = votes[topic.id] ?? null;
            return (
              <li key={topic.id} className="flex items-center gap-7.5 border-b border-dashed border-ds-hairline px-7.5 py-5 last:border-b-0">
                <VoteControl
                  subject={topic.title}
                  score={displayScore(topic, current)}
                  userVote={current}
                  disabled={topic.status === "Closed"}
                  onVote={(direction) => vote(topic.id, direction)}
                />
                <div className="min-w-0 grow">
                  <h4 className="mb-1.25 text-[15px] text-ds-ink">
                    <a href="#apps-vote-list" className="hover:text-ds-primary">
                      {topic.title}
                    </a>
                  </h4>
                  <p className="mb-2.5 font-ds-text text-ds-body text-ds-ink-muted-48">{topic.description}</p>
                  <p className="mb-1.25 flex flex-wrap items-center gap-5 font-ds-text text-ds-body text-ds-ink-muted-48">
                    <span className="inline-flex items-center gap-1.25">
                      <MemberAvatar name={topic.author} size="sm" className="size-6!" />
                      <a href="#apps-vote-list" className="font-semibold hover:text-ds-primary">
                        {topic.author}
                      </a>
                    </span>
                    <MetaItem icon="tabler:calendar">{`Posted on: ${topic.posted}`}</MetaItem>
                    <MetaItem icon="tabler:tag">
                      <ToneBadge tone="dark" className="text-ds-primary!">
                        {topic.tag}
                      </ToneBadge>
                    </MetaItem>
                    <MetaItem icon="tabler:messages">
                      <a href="#apps-vote-list" className="hover:text-ds-primary">{`Comments: ${topic.comments}`}</a>
                    </MetaItem>
                    <MetaItem icon="tabler:clock">{`Ends in: ${topic.endsIn}`}</MetaItem>
                    <MetaItem icon="tabler:users">{`Votes: ${topic.votes.toLocaleString("en-US")}`}</MetaItem>
                    <MetaItem icon="tabler:lock">
                      <ToneBadge tone={topic.statusTone} variant="solid">
                        {topic.status}
                      </ToneBadge>
                    </MetaItem>
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <Modal
        open={adding}
        onClose={closeModal}
        title="Add New Topic"
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="pearl" size="sm" onClick={closeModal}>
              Cancel
            </Button>
            <Button size="sm" disabled={!title.trim()} onClick={addTopic}>
              Add Topic
            </Button>
          </div>
        }
      >
        <div className="grid gap-4">
          <TextField label="Topic" value={title} onChange={(event) => setTitle(event.target.value)} />
          <TextArea label="Description" value={description} onChange={(event) => setDescription(event.target.value)} />
        </div>
      </Modal>
    </Card>
  );
}
