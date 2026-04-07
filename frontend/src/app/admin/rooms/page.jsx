'use client';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Edit2, Trash2, X, Check } from 'lucide-react';
import { roomService } from '@/services/roomService';
import Modal from '@/components/ui/Modal';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { ROOM_TYPES, AMENITIES } from '@/utils/constants';
import { formatCurrency } from '@/utils/formatDate';
import toast from 'react-hot-toast';

const emptyForm = { name: '', type: 'Standard', price: '', description: '', maxGuests: 2, size: '', amenities: [] };

export default function AdminRoomsPage() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [editRoom, setEditRoom] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const fetchRooms = async () => {
    setLoading(true);
    try {
      const { data } = await roomService.getRooms();
      setRooms(data.rooms || data);
    } catch { toast.error('Failed to load rooms'); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchRooms(); }, []);

  const openAdd = () => { setEditRoom(null); setForm(emptyForm); setModal(true); };
  const openEdit = (room) => {
    setEditRoom(room);
    setForm({ name: room.name, type: room.type, price: room.price, description: room.description, maxGuests: room.maxGuests || 2, size: room.size || '', amenities: room.amenities || [] });
    setModal(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editRoom) await roomService.updateRoom(editRoom._id, form);
      else await roomService.createRoom(form);
      toast.success(editRoom ? 'Room updated!' : 'Room created!');
      setModal(false);
      fetchRooms();
    } catch (err) {
      toast.error(err.message || 'Save failed');
    } finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this room?')) return;
    try {
      await roomService.deleteRoom(id);
      setRooms((r) => r.filter((rm) => rm._id !== id));
      toast.success('Room deleted');
    } catch (err) { toast.error(err.message || 'Delete failed'); }
  };

  const toggleAmenity = (id) => setForm((f) => ({
    ...f, amenities: f.amenities.includes(id) ? f.amenities.filter((a) => a !== id) : [...f.amenities, id],
  }));

  return (
    <div className="min-h-screen bg-primary pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between">
          <h1 className="text-3xl font-serif luxury-heading">Manage Rooms</h1>
          <Button onClick={openAdd}><Plus size={16} /> Add Room</Button>
        </motion.div>

        <div className="bg-card-bg border border-border-color rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border-color text-text-muted text-xs uppercase">
                  <th className="text-left py-3 px-4">Room Name</th>
                  <th className="text-left py-3 px-4">Type</th>
                  <th className="text-left py-3 px-4">Price/Night</th>
                  <th className="text-left py-3 px-4">Max Guests</th>
                  <th className="text-left py-3 px-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan={5} className="text-center py-8 text-text-muted">Loading...</td></tr>
                ) : rooms.length === 0 ? (
                  <tr><td colSpan={5} className="text-center py-8 text-text-muted">No rooms found</td></tr>
                ) : rooms.map((room) => (
                  <tr key={room._id} className="border-b border-border-color/50 hover:bg-white/2 transition-colors">
                    <td className="py-3 px-4 text-white font-medium">{room.name}</td>
                    <td className="py-3 px-4"><span className="bg-accent/20 text-accent text-xs px-2 py-1 rounded-full">{room.type}</span></td>
                    <td className="py-3 px-4 text-accent font-semibold">{formatCurrency(room.price)}</td>
                    <td className="py-3 px-4 text-text-secondary">{room.maxGuests || 2}</td>
                    <td className="py-3 px-4">
                      <div className="flex gap-2">
                        <button onClick={() => openEdit(room)} className="p-1.5 text-text-muted hover:text-accent transition-colors"><Edit2 size={15} /></button>
                        <button onClick={() => handleDelete(room._id)} className="p-1.5 text-text-muted hover:text-red-400 transition-colors"><Trash2 size={15} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <Modal isOpen={modal} onClose={() => setModal(false)} title={editRoom ? 'Edit Room' : 'Add New Room'} size="lg">
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input label="Room Name" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} required />
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-1.5">Type</label>
              <select value={form.type} onChange={(e) => setForm((f) => ({ ...f, type: e.target.value }))}
                className="w-full bg-secondary border border-border-color text-white rounded px-4 py-3 focus:outline-none focus:border-accent">
                {ROOM_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <Input label="Price per Night (₹)" type="number" value={form.price} onChange={(e) => setForm((f) => ({ ...f, price: e.target.value }))} required />
            <Input label="Max Guests" type="number" value={form.maxGuests} onChange={(e) => setForm((f) => ({ ...f, maxGuests: e.target.value }))} />
            <Input label="Room Size (sq ft)" value={form.size} onChange={(e) => setForm((f) => ({ ...f, size: e.target.value }))} />
          </div>
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-1.5">Description</label>
            <textarea value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
              rows={3} className="w-full bg-secondary border border-border-color text-white placeholder-text-muted rounded px-4 py-3 focus:outline-none focus:border-accent resize-none" />
          </div>
          <div>
            <label className="block text-sm font-medium text-text-secondary mb-2">Amenities</label>
            <div className="grid grid-cols-3 gap-2">
              {AMENITIES.map((a) => (
                <label key={a.id} className={`flex items-center gap-2 px-3 py-2 rounded border cursor-pointer transition-colors ${form.amenities.includes(a.id) ? 'border-accent bg-accent/10 text-accent' : 'border-border-color text-text-secondary hover:border-accent/50'}`}>
                  <input type="checkbox" className="hidden" checked={form.amenities.includes(a.id)} onChange={() => toggleAmenity(a.id)} />
                  {form.amenities.includes(a.id) ? <Check size={12} /> : <div className="w-3 h-3" />}
                  <span className="text-xs">{a.label}</span>
                </label>
              ))}
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <Button type="submit" loading={saving} className="flex-1">Save Room</Button>
            <Button type="button" variant="secondary" onClick={() => setModal(false)}>Cancel</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
