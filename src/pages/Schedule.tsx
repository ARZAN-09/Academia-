import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useAppStore } from '../store/useAppStore';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { Input, Select } from '../components/ui/Input';
import { Plus, Trash2, Clock, MapPin, User, Calendar as CalendarIcon, Type, Hash, Pencil } from 'lucide-react';
import { Badge } from '../components/ui/Badge';

const Schedule = () => {
  const { schedule, addClass, deleteClass, updateClass } = useAppStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [activeDay, setActiveDay] = useState('Monday');

  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  const [formData, setFormData] = useState({
    subject: '',
    code: '',
    professor: '',
    room: '',
    startTime: '',
    endTime: '',
    day: 'Monday',
    color: '#6366f1',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      updateClass(editingId, formData);
    } else {
      addClass({
        ...formData,
        id: Math.random().toString(36).substr(2, 9),
      });
    }
    setIsModalOpen(false);
    setEditingId(null);
    setFormData({
      subject: '',
      code: '',
      professor: '',
      room: '',
      startTime: '',
      endTime: '',
      day: 'Monday',
      color: '#6366f1',
    });
  };

  const handleEdit = (c: any) => {
    setFormData({
      subject: c.subject,
      code: c.code,
      professor: c.professor,
      room: c.room,
      startTime: c.startTime,
      endTime: c.endTime,
      day: c.day,
      color: c.color,
    });
    setEditingId(c.id);
    setIsModalOpen(true);
  };

  const filteredSchedule = schedule.filter((c) => c.day === activeDay);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">My Schedule</h1>
        <Button size="sm" className="gap-2 rounded-xl" onClick={() => setIsModalOpen(true)}>
          <Plus className="w-4 h-4" />
          Add Class
        </Button>
      </header>

      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {days.map((day) => (
          <button
            key={day}
            onClick={() => setActiveDay(day)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all whitespace-nowrap ${
              activeDay === day
                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20'
                : 'bg-zinc-900 text-zinc-500 hover:text-zinc-300'
            }`}
          >
            {day}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filteredSchedule.length > 0 ? (
          filteredSchedule
            .sort((a, b) => a.startTime.localeCompare(b.startTime))
            .map((c) => (
              <Card key={c.id} className="relative overflow-hidden group">
                <div
                  className="absolute left-0 top-0 bottom-0 w-1.5"
                  style={{ backgroundColor: c.color }}
                />
                <div className="flex justify-between items-start">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-zinc-100">{c.subject}</h3>
                      <Badge variant="default">{c.code}</Badge>
                    </div>
                    <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-zinc-400">
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {c.startTime} - {c.endTime}
                      </div>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {c.room}
                      </div>
                      <div className="flex items-center gap-1 col-span-2">
                        <User className="w-3 h-3" />
                        {c.professor}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-zinc-600 hover:text-indigo-500"
                      onClick={() => handleEdit(c)}
                    >
                      <Pencil className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-zinc-600 hover:text-red-500"
                      onClick={() => deleteClass(c.id)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))
        ) : (
          <div className="text-center py-12 space-y-3">
            <div className="w-16 h-16 bg-zinc-900 rounded-full flex items-center justify-center mx-auto">
              <CalendarIcon className="w-8 h-8 text-zinc-700" />
            </div>
            <p className="text-zinc-500 text-sm">No classes scheduled for {activeDay}.</p>
          </div>
        )}
      </div>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => {
          setIsModalOpen(false);
          setEditingId(null);
          setFormData({
            subject: '',
            code: '',
            professor: '',
            room: '',
            startTime: '',
            endTime: '',
            day: 'Monday',
            color: '#6366f1',
          });
        }} 
        title={editingId ? "Edit Class" : "Add New Class"}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Subject Name"
            placeholder="e.g. Computer Science"
            icon={Type}
            required
            value={formData.subject}
            onChange={(e: any) => setFormData({ ...formData, subject: e.target.value })}
          />
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Subject Code"
              placeholder="CS101"
              icon={Hash}
              required
              value={formData.code}
              onChange={(e: any) => setFormData({ ...formData, code: e.target.value })}
            />
            <Input
              label="Room"
              placeholder="Lab 01"
              icon={MapPin}
              required
              value={formData.room}
              onChange={(e: any) => setFormData({ ...formData, room: e.target.value })}
            />
          </div>
          <Input
            label="Professor"
            placeholder="Dr. Smith"
            icon={User}
            required
            value={formData.professor}
            onChange={(e: any) => setFormData({ ...formData, professor: e.target.value })}
          />
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Start Time"
              type="time"
              icon={Clock}
              required
              value={formData.startTime}
              onChange={(e: any) => setFormData({ ...formData, startTime: e.target.value })}
            />
            <Input
              label="End Time"
              type="time"
              icon={Clock}
              required
              value={formData.endTime}
              onChange={(e: any) => setFormData({ ...formData, endTime: e.target.value })}
            />
          </div>
          <Select
            label="Day of Week"
            value={formData.day}
            onChange={(e: any) => setFormData({ ...formData, day: e.target.value })}
          >
            {days.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </Select>
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-zinc-400 uppercase tracking-wider ml-1">Color Tag</label>
            <div className="flex gap-2">
              {['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'].map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => setFormData({ ...formData, color })}
                  className={`w-8 h-8 rounded-full transition-all ${
                    formData.color === color ? 'ring-2 ring-white ring-offset-2 ring-offset-zinc-900 scale-110' : ''
                  }`}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>
          <Button type="submit" className="w-full mt-4 gap-2 rounded-xl">
            <Plus className="w-4 h-4" />
            {editingId ? "Update Class" : "Save Class"}
          </Button>
        </form>
      </Modal>
    </motion.div>
  );
};

export default Schedule;
