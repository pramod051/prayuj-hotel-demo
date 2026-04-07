import { useState, useEffect, useCallback } from 'react';
import { roomService } from '@/services/roomService';

export const useRooms = (params = {}) => {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchRooms = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const { data } = await roomService.getRooms(params);
      setRooms(data.rooms || data);
    } catch (err) {
      setError(err.message || 'Failed to fetch rooms');
    } finally {
      setLoading(false);
    }
  }, [JSON.stringify(params)]);

  useEffect(() => { fetchRooms(); }, [fetchRooms]);

  return { rooms, loading, error, refetch: fetchRooms };
};
