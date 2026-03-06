import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useAppStore } from '../store/useAppStore';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { Input } from '../components/ui/Input';
import { Plus, Trash2, Search, FileText, Type, Tag, Pencil } from 'lucide-react';
import { format } from 'date-fns';

const Notes = () => {
  const { notes, addNote, deleteNote, updateNote } = useAppStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const [formData, setFormData] = useState({
    title: '',
    content: '',
    tags: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const noteData = {
      title: formData.title,
      content: formData.content,
      tags: formData.tags.split(',').map(t => t.trim()).filter(t => t !== ''),
    };

    if (editingId) {
      updateNote(editingId, noteData);
    } else {
      addNote({
        id: Math.random().toString(36).substr(2, 9),
        ...noteData,
        createdAt: new Date().toISOString(),
      });
    }
    setIsModalOpen(false);
    setEditingId(null);
    setFormData({ title: '', content: '', tags: '' });
  };

  const handleEdit = (note: any) => {
    setFormData({
      title: note.title,
      content: note.content,
      tags: note.tags.join(', '),
    });
    setEditingId(note.id);
    setIsModalOpen(true);
  };

  const filteredNotes = notes.filter(n => 
    n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    n.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Notes</h1>
        <Button size="sm" className="gap-2 rounded-xl" onClick={() => setIsModalOpen(true)}>
          <Plus className="w-4 h-4" />
          Create Note
        </Button>
      </header>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
        <input
          type="text"
          placeholder="Search notes..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-zinc-900 border border-zinc-800 rounded-xl pl-10 pr-4 py-2.5 text-sm text-zinc-100 focus:outline-none focus:border-indigo-500 transition-all"
        />
      </div>

      <div className="grid grid-cols-1 gap-4">
        {filteredNotes.length > 0 ? (
          filteredNotes.map((note) => (
            <Card key={note.id} className="group">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-zinc-100">{note.title}</h3>
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-zinc-600 hover:text-indigo-500 h-8 w-8"
                    onClick={() => handleEdit(note)}
                  >
                    <Pencil className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-zinc-600 hover:text-red-500 h-8 w-8"
                    onClick={() => deleteNote(note.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              <p className="text-sm text-zinc-400 line-clamp-3 mb-4">{note.content}</p>
              <div className="flex items-center justify-between">
                <div className="flex gap-1">
                  {note.tags.map(tag => (
                    <span key={tag} className="text-[10px] bg-zinc-800 text-zinc-500 px-2 py-0.5 rounded-full">
                      #{tag}
                    </span>
                  ))}
                </div>
                <span className="text-[10px] text-zinc-600">
                  {format(new Date(note.createdAt), 'MMM d, yyyy')}
                </span>
              </div>
            </Card>
          ))
        ) : (
          <div className="text-center py-12 text-zinc-500 bg-zinc-900/30 rounded-2xl border border-dashed border-zinc-800">
            <FileText className="w-10 h-10 mx-auto mb-3 opacity-20" />
            {searchQuery ? 'No notes match your search.' : 'No notes created yet.'}
          </div>
        )}
      </div>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => {
          setIsModalOpen(false);
          setEditingId(null);
          setFormData({ title: '', content: '', tags: '' });
        }} 
        title={editingId ? "Edit Note" : "Create Note"}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Title"
            placeholder="Note title"
            icon={Type}
            required
            value={formData.title}
            onChange={(e: any) => setFormData({ ...formData, title: e.target.value })}
          />
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-zinc-400 uppercase tracking-wider ml-1">Content</label>
            <textarea
              className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:border-indigo-500 transition-all min-h-[150px]"
              placeholder="Write your note here..."
              required
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
            />
          </div>
          <Input
            label="Tags (comma separated)"
            placeholder="study, math, exam"
            icon={Tag}
            value={formData.tags}
            onChange={(e: any) => setFormData({ ...formData, tags: e.target.value })}
          />
          <Button type="submit" className="w-full mt-4 gap-2 rounded-xl">
            <Plus className="w-4 h-4" />
            {editingId ? "Update Note" : "Save Note"}
          </Button>
        </form>
      </Modal>
    </motion.div>
  );
};

export default Notes;
