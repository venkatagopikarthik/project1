export interface UserData {
  id: string;
  name: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  location: string;
  lastLogin: string;
  favoriteGenres: string[];
  totalListeningTime: number;
  songsPlayed: number;
  downloadedSongs: string[];
  recentActivity: Array<{
    type: 'login' | 'download' | 'remix' | 'profile_update';
    timestamp: string;
    details: string;
  }>;
}

export const currentUser: UserData = {
  id: 'user_001',
  name: 'Shaik Uzma',
  email: 'user@example.com',
  phone: '+91 9876543210',
  dateOfBirth: '1995-06-15',
  location: 'Hyderabad, India',
  lastLogin: new Date().toISOString(),
  favoriteGenres: ['Romantic', 'Pop', 'Classical'],
  totalListeningTime: 1250, // in minutes
  songsPlayed: 342,
  downloadedSongs: ['h1', 't1', 'e1', 'h3', 't2'],
  recentActivity: [
    {
      type: 'login',
      timestamp: new Date().toISOString(),
      details: 'Logged in to VibeSync'
    },
    {
      type: 'download',
      timestamp: new Date(Date.now() - 3600000).toISOString(),
      details: 'Downloaded "Tum Hi Ho" by Arijit Singh'
    },
    {
      type: 'remix',
      timestamp: new Date(Date.now() - 7200000).toISOString(),
      details: 'Created EDM remix of "Shape of You"'
    }
  ]
};

export const updateUserData = (updates: Partial<UserData>) => {
  Object.assign(currentUser, updates);
  
  // Add activity log for profile updates
  if (updates.name || updates.email || updates.phone || updates.dateOfBirth || updates.location) {
    currentUser.recentActivity.unshift({
      type: 'profile_update',
      timestamp: new Date().toISOString(),
      details: 'Updated profile information'
    });
  }
  
  // Keep only last 10 activities
  currentUser.recentActivity = currentUser.recentActivity.slice(0, 10);
};

export const addActivity = (activity: { type: 'login' | 'download' | 'remix' | 'profile_update'; details: string }) => {
  currentUser.recentActivity.unshift({
    ...activity,
    timestamp: new Date().toISOString()
  });
  
  // Keep only last 10 activities
  currentUser.recentActivity = currentUser.recentActivity.slice(0, 10);
};