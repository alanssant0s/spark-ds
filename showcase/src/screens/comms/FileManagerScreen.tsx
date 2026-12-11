import { useMemo, useState } from "react";
import { Card, SearchInput, Table } from "@ds";
import { FILES, FILE_DEFAULT_PAGE_SIZE, FILE_TYPE_OPTIONS, FOLDERS } from "@/data/comms/files";
import { PaneToggle, ResponsivePane } from "./parts/ResponsivePane";
import { ToneButton } from "./parts/ToneButton";
import { FilterSelect, usePageSize } from "./parts/tableControls";
import { FileSidebar } from "./files/FileSidebar";
import { FolderCard } from "./files/FolderCard";
import { buildFileColumns } from "./files/fileColumns";
import { Icon } from "@/components/Icon";

function toggled(set: ReadonlySet<string>, id: string): Set<string> {
  const next = new Set(set);
  if (next.has(id)) next.delete(id);
  else next.add(id);
  return next;
}

export default function FileManagerScreen() {
  const [files, setFiles] = useState(FILES);
  const [folders, setFolders] = useState(FOLDERS);
  const [query, setQuery] = useState("");
  const [type, setType] = useState("");
  const [selected, setSelected] = useState<ReadonlySet<string>>(new Set());
  const [starred, setStarred] = useState<ReadonlySet<string>>(new Set());
  const [navOpen, setNavOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("my-files");
  const { pageSize, control: pageSizeControl } = usePageSize(FILE_DEFAULT_PAGE_SIZE);

  const visibleFiles = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return files
      .filter((file) => (type ? file.type === type : true))
      .filter((file) => (needle ? `${file.name} ${file.owner}`.toLowerCase().includes(needle) : true))
      .slice(0, pageSize);
  }, [files, query, type, pageSize]);

  const visibleFolders = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (type && type !== "Folder") return [];
    return folders.filter((folder) => (needle ? folder.name.toLowerCase().includes(needle) : true));
  }, [folders, query, type]);

  const deleteFiles = (ids: ReadonlySet<string>) => {
    setFiles((current) => current.filter((file) => !ids.has(file.id)));
    setSelected(new Set());
  };

  const columns = buildFileColumns({
    selected,
    starred,
    onToggleSelect: (id) => setSelected((current) => toggled(current, id)),
    onToggleStar: (id) => setStarred((current) => toggled(current, id)),
    onDelete: (id) => deleteFiles(new Set([id])),
  });

  return (
    <div className="flex h-[calc(100vh-200px)] lg:gap-1.25">
      <ResponsivePane title="Files" open={navOpen} onClose={() => setNavOpen(false)} className="h-full w-62.5 shrink-0">
        <FileSidebar
          activeId={activeNav}
          onSelect={(id) => {
            setActiveNav(id);
            setNavOpen(false);
          }}
        />
      </ResponsivePane>

      <Card
        className="h-full min-w-0 flex-1"
        bodyClassName="overflow-y-auto"
        title={
          <div className="flex items-center gap-2.5 font-normal">
            <PaneToggle label="Open files menu" onClick={() => setNavOpen(true)} />
            <SearchInput size="sm" className="w-56" aria-label="Search files" placeholder="Search files..." value={query} onChange={(event) => setQuery(event.target.value)} />
            {selected.size > 0 ? (
              <ToneButton tone="danger" size="sm" onClick={() => deleteFiles(selected)}>
                <Icon name="tabler:trash" /> Delete
              </ToneButton>
            ) : null}
          </div>
        }
        actions={
          <div className="flex flex-wrap items-center gap-2.5 font-normal md:flex-nowrap">
            <span className="me-2.5 text-nowrap font-semibold">Filter By:</span>
            <FilterSelect label="File Type" options={FILE_TYPE_OPTIONS} value={type} onChange={setType} />
            {pageSizeControl}
          </div>
        }
      >
        <div className="mb-5 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
          {visibleFolders.map((folder) => (
            <FolderCard key={folder.id} folder={folder} onDelete={(id) => setFolders((current) => current.filter((item) => item.id !== id))} />
          ))}
        </div>
        <Table density="compact" appearance="flush" footerLabel={false} columns={columns} rows={visibleFiles} rowKey={(file) => file.id} empty="No files found." />
      </Card>
    </div>
  );
}
