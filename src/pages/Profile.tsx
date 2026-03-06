import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useAppStore } from '../store/useAppStore';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { Input, Select } from '../components/ui/Input';
import { Plus, Trash2, ExternalLink, BookOpen, Settings, LogOut, Github, Mail } from 'lucide-react';
import { Badge } from '../components/ui/Badge';

const Profile = () => {
  const { resources, addResource, deleteResource, user, logout, currency, setCurrency } = useAppStore();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const currencies: { code: 'USD' | 'INR' | 'EUR' | 'GBP'; symbol: string; name: string }[] = [
    { code: 'USD', symbol: '$', name: 'US Dollar' },
    { code: 'INR', symbol: '₹', name: 'Indian Rupee' },
    { code: 'EUR', symbol: '€', name: 'Euro' },
    { code: 'GBP', symbol: '£', name: 'British Pound' },
  ];

  const [formData, setFormData] = useState({
    title: '',
    type: 'Website' as 'PDF' | 'Website' | 'Video' | 'Other',
    link: '',
    subject: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addResource({
      id: Math.random().toString(36).substr(2, 9),
      ...formData,
    });
    setIsModalOpen(false);
    setFormData({ title: '', type: 'Website', link: '', subject: '' });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <header className="flex flex-col items-center py-6">
        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 p-1 mb-4 shadow-xl shadow-indigo-500/20">
          <div className="w-full h-full rounded-full bg-zinc-900 flex items-center justify-center text-3xl font-bold uppercase">
            {user?.name?.charAt(0) || 'U'}
          </div>
        </div>
        <h1 className="text-2xl font-bold">{user?.name || 'User'}</h1>
        <p className="text-zinc-500 text-sm">{user?.email || 'student@university.edu'}</p>
        
        <div className="flex gap-4 mt-6">
          <Button variant="outline" size="sm" className="gap-2">
            <Settings className="w-4 h-4" />
            Settings
          </Button>
          <Button variant="danger" size="sm" className="gap-2" onClick={logout}>
            <LogOut className="w-4 h-4" />
            Logout
          </Button>
        </div>
      </header>

      <section className="space-y-4">
        <h3 className="text-lg font-bold">Preferences</h3>
        <Card className="p-4 space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-medium text-zinc-400 uppercase tracking-wider">Currency Selection</label>
            <div className="grid grid-cols-2 gap-2">
              {currencies.map((curr) => (
                <button
                  key={curr.code}
                  onClick={() => setCurrency(curr.code)}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl border transition-all ${
                    currency === curr.code
                      ? 'bg-indigo-600/10 border-indigo-500 text-indigo-500'
                      : 'bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                  }`}
                >
                  <span className="text-sm font-medium">{curr.name}</span>
                  <span className="text-lg font-bold">{curr.symbol}</span>
                </button>
              ))}
            </div>
          </div>
        </Card>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold">Study Resources</h3>
          <Button size="sm" variant="secondary" className="gap-2" onClick={() => setIsModalOpen(true)}>
            <Plus className="w-4 h-4" />
            Add
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-3">
          {resources.length > 0 ? (
            resources.map((res) => (
              <Card key={res.id} className="p-3">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-zinc-900 rounded-xl flex items-center justify-center border border-zinc-800">
                    <BookOpen className="w-5 h-5 text-indigo-500" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm font-bold text-zinc-100">{res.title}</h4>
                    <div className="flex items-center gap-2">
                      <Badge variant="info" className="text-[8px]">{res.type}</Badge>
                      {res.subject && <span className="text-[10px] text-zinc-500">{res.subject}</span>}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <a
                      href={res.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 text-zinc-500 hover:text-indigo-500 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                    <button
                      onClick={() => deleteResource(res.id)}
                      className="p-2 text-zinc-500 hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </Card>
            ))
          ) : (
            <div className="text-center py-8 text-zinc-500 text-sm bg-zinc-900/30 rounded-2xl border border-dashed border-zinc-800">
              No resources saved yet.
            </div>
          )}
        </div>
      </section>

      <section className="space-y-4">
        <h3 className="text-lg font-bold">About Developer</h3>
        <Card className="p-4 space-y-4">
          <p className="text-sm text-zinc-400">
            Academia is a student-first productivity tool designed to simplify college life. 
            Built with React, TypeScript, and TailwindCSS.
          </p>
          <div className="flex gap-4">
            <a href="#" className="flex items-center gap-2 text-xs text-zinc-500 hover:text-zinc-100">
              <Github className="w-4 h-4" />
              GitHub
            </a>
            <a href="#" className="flex items-center gap-2 text-xs text-zinc-500 hover:text-zinc-100">
              <Mail className="w-4 h-4" />
              Support
            </a>
          </div>
        </Card>
      </section>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add Resource">
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Resource Title"
            placeholder="e.g. React Documentation"
            required
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          />
          <Input
            label="Link URL"
            placeholder="https://..."
            required
            value={formData.link}
            onChange={(e) => setFormData({ ...formData, link: e.target.value })}
          />
          <div className="grid grid-cols-2 gap-4">
            <Select
              label="Type"
              value={formData.type}
              onChange={(e: any) => setFormData({ ...formData, type: e.target.value })}
            >
              <option value="Website">Website</option>
              <option value="PDF">PDF</option>
              <option value="Video">Video</option>
              <option value="Other">Other</option>
            </Select>
            <Input
              label="Subject (Optional)"
              placeholder="e.g. CS"
              value={formData.subject}
              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
            />
          </div>
          <Button type="submit" className="w-full mt-4 gap-2 rounded-xl">
            <Plus className="w-4 h-4" />
            Save Resource
          </Button>
        </form>
      </Modal>
    </motion.div>
  );
};

export default Profile;
