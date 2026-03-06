import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useAppStore } from '../store/useAppStore';
import { Card, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { Input } from '../components/ui/Input';
import { Plus, Check, X, Trash2, PieChart as PieIcon, BookOpen, GraduationCap, Pencil } from 'lucide-react';
import { Badge } from '../components/ui/Badge';
import { AttendanceChart } from '../components/charts/AttendanceChart';

const Attendance = () => {
  const { attendance, addAttendance, updateAttendance, deleteAttendance, renameAttendance } = useAppStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [subjectName, setSubjectName] = useState('');

  const handleAddSubject = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      renameAttendance(editingId, subjectName);
    } else {
      addAttendance({
        id: Math.random().toString(36).substr(2, 9),
        subject: subjectName,
        totalClasses: 0,
        attendedClasses: 0,
      });
    }
    setSubjectName('');
    setEditingId(null);
    setIsModalOpen(false);
  };

  const handleEdit = (record: any) => {
    setSubjectName(record.subject);
    setEditingId(record.id);
    setIsModalOpen(true);
  };

  const totalAttendance = attendance.reduce((acc, curr) => {
    acc.total += curr.totalClasses;
    acc.attended += curr.attendedClasses;
    return acc;
  }, { total: 0, attended: 0 });

  const attendanceData = [
    { name: 'Attended', value: totalAttendance.attended, color: '#10b981' },
    { name: 'Missed', value: totalAttendance.total - totalAttendance.attended, color: '#ef4444' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Attendance</h1>
        <Button size="sm" className="gap-2 rounded-xl" onClick={() => setIsModalOpen(true)}>
          <Plus className="w-4 h-4" />
          Add Subject
        </Button>
      </header>

      {attendance.length > 0 && (
        <Card className="bg-zinc-900/30">
          <CardHeader className="flex flex-row items-center gap-2">
            <PieIcon className="w-4 h-4 text-indigo-500" />
            <CardTitle className="text-sm">Distribution</CardTitle>
          </CardHeader>
          <div className="flex items-center justify-center -mt-4">
            <AttendanceChart data={attendanceData} />
          </div>
        </Card>
      )}

      <div className="space-y-4">
        {attendance.length > 0 ? (
          attendance.map((record) => {
            const percentage = record.totalClasses > 0 
              ? Math.round((record.attendedClasses / record.totalClasses) * 100) 
              : 0;
            
            const status = percentage >= 75 ? 'success' : percentage >= 60 ? 'warning' : 'danger';

            return (
              <Card key={record.id} className="space-y-4 border-zinc-800/50">
                <div className="flex justify-between items-start">
                  <div className="flex gap-3">
                    <div className="w-10 h-10 bg-zinc-900 rounded-xl flex items-center justify-center border border-zinc-800">
                      <BookOpen className="w-5 h-5 text-indigo-500" />
                    </div>
                    <div>
                      <h3 className="font-bold text-zinc-100">{record.subject}</h3>
                      <p className="text-xs text-zinc-500">
                        {record.attendedClasses} / {record.totalClasses} classes attended
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={status}>{percentage}%</Badge>
                    <div className="flex items-center">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-zinc-600 hover:text-indigo-500 h-8 w-8"
                        onClick={() => handleEdit(record)}
                      >
                        <Pencil className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-zinc-600 hover:text-red-500 h-8 w-8"
                        onClick={() => deleteAttendance(record.id)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-500 ${
                      status === 'success' ? 'bg-emerald-500' : status === 'warning' ? 'bg-amber-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>

                <div className="flex gap-2">
                  <Button
                    variant="secondary"
                    className="flex-1 gap-2 text-emerald-500 bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/20 rounded-xl"
                    onClick={() => updateAttendance(record.id, true)}
                  >
                    <Check className="w-4 h-4" />
                    Present
                  </Button>
                  <Button
                    variant="secondary"
                    className="flex-1 gap-2 text-red-500 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 rounded-xl"
                    onClick={() => updateAttendance(record.id, false)}
                  >
                    <X className="w-4 h-4" />
                    Absent
                  </Button>
                </div>
              </Card>
            );
          })
        ) : (
          <div className="text-center py-12 text-zinc-500 bg-zinc-900/30 rounded-2xl border border-dashed border-zinc-800">
            <BookOpen className="w-10 h-10 mx-auto mb-3 opacity-20" />
            No subjects added for attendance tracking.
          </div>
        )}
      </div>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => {
          setIsModalOpen(false);
          setEditingId(null);
          setSubjectName('');
        }} 
        title={editingId ? "Edit Subject" : "Add Subject"}
      >
        <form onSubmit={handleAddSubject} className="space-y-4">
          <Input
            label="Subject Name"
            placeholder="e.g. Mathematics"
            icon={GraduationCap}
            required
            value={subjectName}
            onChange={(e: any) => setSubjectName(e.target.value)}
          />
          <Button type="submit" className="w-full gap-2 rounded-xl">
            <Plus className="w-4 h-4" />
            {editingId ? "Update Subject" : "Add Subject"}
          </Button>
        </form>
      </Modal>
    </motion.div>
  );
};

export default Attendance;
