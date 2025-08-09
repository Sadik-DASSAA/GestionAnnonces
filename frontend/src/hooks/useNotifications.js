// ✅ src/hooks/useNotifications.js
import { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const useNotifications = () => {
  const { authToken, isAuthenticated } = useAuth();
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    const fetchUnread = async () => {
      if (!isAuthenticated || !authToken) return;
      try {
        const res = await axios.get('/api/notifications/', {
          headers: { Authorization: `Bearer ${authToken}` }
        });
        const unread = res.data.filter(n => n.lu === false).length;
        setUnreadCount(unread);
      } catch (err) {
        console.error('Erreur notification:', err);
      }
    };

    fetchUnread();
    const interval = setInterval(fetchUnread, 15000);
    return () => clearInterval(interval);
  }, [authToken, isAuthenticated]);

  return unreadCount;
};

export default useNotifications;
