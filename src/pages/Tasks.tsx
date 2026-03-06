import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useAppStore } from '../store/useAppStore';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { Input, Select } from '../components/ui/Input';
import { Plus, Trash2, CheckCircle2, Circle, Clock, AlertCircle, CheckSquare, Type, Pencil } from 'lucide-react';
import { Badge } from '../components/ui/Badge';

const Tasks = () => {
  const { tasks, addTask, toggleTask, deleteTask, updateTask } = useAppStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    title: '',
    priority: 'medium' as 'low' | 'medium' | 'high',
    deadline: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      updateTask(editingId, formData);
    } else {
      addTask({
        id: Math.random().toString(36).substr(2, 9),
        title: formData.title,
        priority: formData.priority,
        deadline: formData.deadline,
        completed: false,
      });
    }
    setIsModalOpen(false);
    setEditingId(null);
    setFormData({ title: '', priority: 'medium', deadline: '' });
  };

  const handleEdit = (task: any) => {
    setFormData({
      title: task.title,
      priority: task.priority,
      deadline: task.deadline || '',
    });
    setEditingId(task.id);
    setIsModalOpen(true);
  };

  const sortedTasks = [...tasks].sort((a, b) => {
    if (a.completed !== b.completed) return a.completed ? 1 : -1;
    const priorityMap = { high: 0, medium: 1, low: 2 };
    return priorityMap[a.priority] - priorityMap[b.priority];
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Tasks</h1>
        <Button size="sm" className="gap-2 rounded-xl" onClick={() => setIsModalOpen(true)}>
          <Plus className="w-4 h-4" />
          Add Task
        </Button>
      </header>

      <div className="space-y-3">
        {sortedTasks.length > 0 ? (
          sortedTasks.map((task) => (
            <Card key={task.id} className={`p-3 transition-opacity ${task.completed ? 'opacity-50' : ''}`}>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => toggleTask(task.id)}
                  className={`transition-colors ${task.completed ? 'text-emerald-500' : 'text-zinc-600 hover:text-zinc-400'}`}
                >
                  {task.completed ? <CheckCircle2 className="w-6 h-6" /> : <Circle className="w-6 h-6" />}
                </button>
                <div className="flex-1">
                  <h4 className={`text-sm font-bold ${task.completed ? 'line-through text-zinc-500' : 'text-zinc-100'}`}>
                    {task.title}
                  </h4>
                  <div className="flex items-center gap-3 mt-1">
                    <Badge variant={task.priority === 'high' ? 'danger' : task.priority === 'medium' ? 'warning' : 'info'}>
                      {task.priority}
                    </Badge>
                    {task.deadline && (
                      <div className="flex items-center gap-1 text-[10px] text-zinc-500">
                        <Clock className="w-3 h-3" />
                        {task.deadline}
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-zinc-600 hover:text-indigo-500"
                    onClick={() => handleEdit(task)}
                  >
                    <Pencil className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-zinc-600 hover:text-red-500"
                    onClick={() => deleteTask(task.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>
          ))
        ) : (
          <div className="text-center py-12 text-zinc-500 bg-zinc-900/30 rounded-2xl border border-dashed border-zinc-800">
            <CheckSquare className="w-10 h-10 mx-auto mb-3 opacity-20" />
            No tasks yet. Add one to get started!
          </div>
        )}
      </div>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => {
          setIsModalOpen(false);
          setEditingId(null);
          setFormData({ title: '', priority: 'medium', deadline: '' });
        }} 
        title={editingId ? "Edit Task" : "Add Task"}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Task Title"
            placeholder="e.g. Finish Assignment"
            icon={Type}
            required
            value={formData.title}
            onChange={(e: any) => setFormData({ ...formData, title: e.target.value })}
          />
          <div className="grid grid-cols-2 gap-4">
            <Select
              label="Priority"
              value={formData.priority}
              onChange={(e: any) => setFormData({ ...formData, priority: e.target.value })}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </Select>
            <Input
              label="Deadline"
              type="date"
              icon={Clock}
              value={formData.deadline}
              onChange={(e: any) => setFormData({ ...formData, deadline: e.target.value })}
            />
          </div>
          <Button type="submit" className="w-full mt-4 gap-2 rounded-xl">
            <Plus className="w-4 h-4" />
            {editingId ? "Update Task" : "Add Task"}
          </Button>
        </form>
      </Modal>
    </motion.div>
  );
};

export default Tasks;
