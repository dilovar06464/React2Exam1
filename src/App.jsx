import React, { useState } from 'react'
import { useStore } from '@/components/ui/reduser'
import { MoreVertical, ExternalLink, Plus } from 'lucide-react'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Button } from '@/components/ui/button'
import { UserForm } from '@/components/ui/UserForm'

export default function App() {
  const { users, addUser, deleteUser, updateUser } = useStore()
  const [editingUser, setEditingUser] = useState(null)
  const [isAddOpen, setIsAddOpen] = useState(false)

  return (
    <div className="p-8 bg-slate-50 min-h-screen">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Transactions</h1>
        
        {/* Модалка добавления */}
        <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2"><Plus size={18}/> Add New</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>Добавить транзакцию</DialogTitle></DialogHeader>
            <UserForm 
              buttonText="Создать" 
              onSubmit={(val) => { addUser(val); setIsAddOpen(false); }} 
            />
          </DialogContent>
        </Dialog>
      </div>

      <div className="bg-white rounded-xl border shadow-sm overflow-hidden">
        <Table>
          <TableHeader className="bg-slate-50">
            <TableRow>
      <TableHead className="pl-6">Name</TableHead>
      <TableHead>Card</TableHead> {/* Добавили заголовок */}
      <TableHead>Assigned to</TableHead>
      <TableHead>Last Transaction</TableHead> {/* Добавили заголовок */}
      <TableHead>Status</TableHead>
      <TableHead>Total Used</TableHead>
      <TableHead className="w-10"></TableHead>
    </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((item) => (
              <TableRow key={item.id}>
                <TableCell className="pl-6">
                  <div className="font-bold text-sm">{item.name}</div>
                  <div className="text-xs text-slate-400 flex items-center gap-1">{item.url} <ExternalLink size={10}/></div>
                </TableCell>
                 <TableCell className="text-sm text-slate-500">
          {item.card}
        </TableCell>
                <TableCell>
                  <div className="text-sm font-medium">{item.user}</div>
                  <div className="text-xs text-slate-400">{item.email}</div>
                </TableCell>
                 <TableCell>
          <div className="text-sm text-slate-600">{item.date}</div>
        </TableCell>
                <TableCell>
                  
                  <span className={`text-xs font-bold px-2 py-1 rounded-full ${item.status === 'Done' ? 'bg-green-100 text-green-600' : 'bg-orange-100 text-orange-600'}`}>
                    {item.status}
                  </span>
                </TableCell>
                <TableCell className="font-bold">${item.amount}</TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon"><MoreVertical size={16}/></Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">

                      <DropdownMenuItem onClick={() => setEditingUser(item)}>Edit</DropdownMenuItem>
                      <DropdownMenuItem className="text-red-600" onClick={() => deleteUser(item.id)}>Delete</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Модалка редактирования */}
      <Dialog open={!!editingUser} onOpenChange={() => setEditingUser(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle>Редактировать {editingUser?.name}</DialogTitle></DialogHeader>
          {editingUser && (
            <UserForm 
              initialValues={editingUser} 
              buttonText="Сохранить" 
              onSubmit={(val) => { updateUser({...editingUser, ...val}); setEditingUser(null); }} 
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}