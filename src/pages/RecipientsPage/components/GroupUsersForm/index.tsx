import { useState, type FormEvent } from "react";
import Modal from "react-modal";
import { X, Trash2, Edit } from "lucide-react";
import { useGroupsStore } from "@/zustand/useGroupsStore";
import type { Group, User } from "@/zustand/types";

interface Props { isOpen: boolean; onClose: () => void; group: Group }
export default function GroupUsersForm({ isOpen, onClose, group }: Props) {
  const { groups, addUserToGroup, removeUserFromGroup, updateUserInGroup } = useGroupsStore();
  const currentGroup = groups.find((item) => item.id === group.id) ?? group;
  const [form, setForm] = useState({ name: "", email: "" });
  const [editingId, setEditingId] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [error, setError] = useState("");
  const [existingEmail, setExistingEmail] = useState("");
  const available = [...new Map(groups.flatMap((item) => item.users).map((user) => [user.email.toLowerCase(), user])).values()]
    .filter((user) => !currentGroup.users.some((member) => member.email.toLowerCase() === user.email.toLowerCase()));
  const clear = () => { setForm({ name: "", email: "" }); setEditingId(null); setError(""); };
  const submit = (event: FormEvent) => {
    event.preventDefault();
    try {
      if (editingId) updateUserInGroup(group.id, editingId, form);
      else addUserToGroup(group.id, { id: crypto.randomUUID(), ...form });
      clear();
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Could not save recipient."); }
  };
  const startEdit = (user: User) => { setEditingId(user.id); setForm({ name: user.name, email: user.email }); setError(""); };
  return <Modal isOpen={isOpen} onRequestClose={onClose} contentLabel="Group Users Form Modal"
    className="fixed inset-0 flex items-center justify-center p-4 z-50" shouldCloseOnOverlayClick>
    <div className="bg-white rounded-lg shadow-xl w-full max-w-lg mx-auto max-h-[90vh] overflow-y-auto">
      <div className="flex items-center justify-between p-6 border-b border-gray-200">
        <h2 className="text-xl font-semibold">Manage Users - {currentGroup.name}</h2>
        <button aria-label="Close recipient manager" onClick={onClose}><X size={20} /></button>
      </div>
      <div className="p-6 space-y-5">
        <form onSubmit={submit} className="space-y-3">
          <h3 className="font-medium">{editingId ? "Edit Recipient" : "Add User"}</h3>
          <p className="text-sm text-slate-600">Fictional names and example.com, example.net, example.org, or .test addresses only.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input aria-label="Recipient Name" placeholder="Name" className="border rounded-md px-3 py-2 min-w-0" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required />
            <input aria-label="Recipient Email" placeholder="Email" type="email" className="border rounded-md px-3 py-2 min-w-0" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} required />
          </div>
          {error && <p role="alert" className="text-red-700">{error}</p>}
          <div className="flex gap-2"><button className="bg-blue-600 text-white rounded-md px-3 py-2" type="submit">{editingId ? "Save Recipient" : "Add"}</button><button type="button" onClick={clear} className="border rounded-md px-3 py-2">{editingId ? "Cancel Edit" : "Clear"}</button></div>
        </form>
        {available.length > 0 && <div className="flex flex-wrap gap-2">
          <select aria-label="Existing recipient" className="border rounded-md p-2 min-w-0 max-w-full" value={existingEmail} onChange={(event) => setExistingEmail(event.target.value)}>
            <option value="">Choose an existing recipient</option>{available.map((user) => <option key={user.email.toLowerCase()} value={user.email.toLowerCase()}>{user.name} ({user.email})</option>)}
          </select>
          <button disabled={!existingEmail} className="border rounded-md px-3 py-2 disabled:opacity-50" onClick={() => {
            const user = available.find((item) => item.email.toLowerCase() === existingEmail);
            if (user) { try { addUserToGroup(group.id, { ...user, id: crypto.randomUUID() }); setExistingEmail(""); setError(""); } catch (cause) { setError(cause instanceof Error ? cause.message : "Could not assign recipient."); } }
          }}>Assign to Group</button>
        </div>}
        <input aria-label="Search group recipients" placeholder="Search this group's recipients" value={query} onChange={(event) => setQuery(event.target.value)} className="w-full border rounded-md p-2" />
        <section><h3 className="font-medium mb-3">Users ({currentGroup.users.length})</h3>
          {!currentGroup.users.length ? <p>No users in this group yet</p> : <ul className="space-y-2 max-h-60 overflow-y-auto">
            {currentGroup.users.filter((user) => `${user.name} ${user.email}`.toLowerCase().includes(query.toLowerCase())).map((user) => <li key={user.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-md gap-2">
              <div className="min-w-0"><p className="text-sm font-medium truncate">{user.name}</p><p className="text-xs text-gray-600 break-all">{user.email}</p></div>
              <div className="flex gap-2 shrink-0"><button aria-label={`Edit ${user.name}`} onClick={() => startEdit(user)} className="text-blue-600 p-1"><Edit size={16} /></button>
                <button aria-label={`Remove ${user.name}`} onClick={() => { removeUserFromGroup(group.id, user.id); if (editingId === user.id) clear(); }} className="text-red-600 p-1"><Trash2 size={16} /></button></div>
            </li>)}
          </ul>}
          {currentGroup.users.length > 0 && !currentGroup.users.some((user) => `${user.name} ${user.email}`.toLowerCase().includes(query.toLowerCase())) && <p>No matching recipients.</p>}
        </section>
        <div className="flex justify-end"><button onClick={onClose} className="border px-4 py-2 rounded-md">Close</button></div>
      </div>
    </div>
  </Modal>;
}
