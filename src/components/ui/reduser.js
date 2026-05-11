import { create } from 'zustand';

export const useStore = create((set) => ({
  users: [
    { id: 1, name: 'www.Figma', url: 'figma@475.com', card: 'Visa **** 2468', user: 'Itai Bracha', email: 'itai.bracha31@gmail.com', date: 'Jan 2, 2022', amount: 783.22, status: 'Done', total: 783.22 },
    { id: 2, name: 'Adobe XD', url: 'adobe@1001.com', card: 'Visa **** 2468', user: 'Itai Bracha', email: 'itai.bracha31@gmail.com', date: 'Jan 2, 2022', amount: 783.22, status: 'Done', total: 783.22 },
    { id: 3, name: 'Mailchimp', url: 'mailchimp@8796.com', card: 'Visa **** 2468', user: 'Itai Bracha', email: 'itai.bracha31@gmail.com', date: 'Jan 2, 2022', amount: 783.22, status: 'Done', total: 783.22 },
    { id: 4, name: 'WIX', url: 'wix@46677.com', card: 'Visa **** 2468', user: 'Itai Bracha', email: 'itai.bracha31@gmail.com', date: 'Jan 2, 2022', amount: 783.22, status: 'Pending', total: 783.22 },
    { id: 5, name: 'Youtube', url: 'youtube@6754.com', card: 'Visa **** 2468', user: 'Itai Bracha', email: 'itai.bracha31@gmail.com', date: 'Jan 2, 2022', amount: 783.22, status: 'Pending', total: 783.22 },
  ],
  addUser: (newUser) => set((state) => ({ users: [...state.users, { ...newUser, id: Date.now() }] })),
  deleteUser: (id) => set((state) => ({ users: state.users.filter(u => u.id !== id) })),
  updateUser: (updatedUser) => set((state) => ({
    users: state.users.map(u => u.id === updatedUser.id ? updatedUser : u)
  })),
}));