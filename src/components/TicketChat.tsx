import { useState } from 'react';
import { Send, Trash2, X, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { Ticket, TicketStatus } from '@/types/ticket';
import { cn } from '@/lib/utils';

interface TicketChatProps {
  ticket: Ticket | null;
  onSendMessage: (content: string, isAdmin?: boolean) => void;
  onUpdateStatus: (status: TicketStatus) => void;
  onDeleteTicket: () => void;
  isAdmin?: boolean;
}

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case 'High': return 'bg-red-100 text-red-800 border-red-200';
    case 'Medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
    case 'Low': return 'bg-green-100 text-green-800 border-green-200';
    default: return 'bg-gray-100 text-gray-800 border-gray-200';
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'Open': return 'bg-blue-100 text-blue-800 border-blue-200';
    case 'Answered': return 'bg-green-100 text-green-800 border-green-200';
    case 'Closed': return 'bg-gray-100 text-gray-800 border-gray-200';
    default: return 'bg-gray-100 text-gray-800 border-gray-200';
  }
};

const getCategoryColor = (category: string) => {
  switch (category) {
    case 'System Issue': return 'bg-red-50 text-red-700 border-red-200';
    case 'Service Issue': return 'bg-blue-50 text-blue-700 border-blue-200';
    case 'Billing Issue': return 'bg-purple-50 text-purple-700 border-purple-200';
    case 'Feature Request': return 'bg-green-50 text-green-700 border-green-200';
    case 'Other': return 'bg-gray-50 text-gray-700 border-gray-200';
    default: return 'bg-gray-50 text-gray-700 border-gray-200';
  }
};

const formatMessageTime = (date: Date) => {
  return date.toLocaleString([], { 
    month: 'short', 
    day: 'numeric', 
    hour: '2-digit', 
    minute: '2-digit' 
  });
};

export default function TicketChat({ 
  ticket, 
  onSendMessage, 
  onUpdateStatus, 
  onDeleteTicket,
  isAdmin = true 
}: TicketChatProps) {
  const [newMessage, setNewMessage] = useState('');

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      onSendMessage(newMessage.trim(), isAdmin);
      setNewMessage('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  if (!ticket) {
    return (
      <div className="h-full flex items-center justify-center bg-gray-50">
        <div className="text-center text-gray-500">
          <div className="w-16 h-16 mx-auto mb-4 bg-gray-200 rounded-full flex items-center justify-center">
            <Send className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium mb-2">Select a ticket</h3>
          <p>Choose a ticket from the list to view the conversation</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Header */}
      <div className="p-4 border-b bg-gray-50">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <h2 className="text-lg font-semibold text-gray-900 mb-1">
              {ticket.subject}
            </h2>
            <p className="text-sm text-gray-600 mb-3 line-clamp-2">
              {ticket.description}
            </p>
            <div className="flex items-center gap-2 flex-wrap">
              <Badge 
                variant="outline" 
                className={cn("text-xs", getCategoryColor(ticket.category))}
              >
                {ticket.category}
              </Badge>
              <Badge 
                variant="outline" 
                className={cn("text-xs", getPriorityColor(ticket.priority))}
              >
                {ticket.priority} Priority
              </Badge>
              <Badge 
                variant="outline" 
                className={cn("text-xs", getStatusColor(ticket.status))}
              >
                {ticket.status}
              </Badge>
              <span className="text-xs text-gray-500">
                by {ticket.employeeName}
              </span>
            </div>
          </div>
          
          {/* Admin Controls */}
          {isAdmin && (
            <div className="flex items-center gap-2">
              <Select value={ticket.status} onValueChange={onUpdateStatus}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Open">Open</SelectItem>
                  <SelectItem value="Answered">Answered</SelectItem>
                  <SelectItem value="Closed">Closed</SelectItem>
                </SelectContent>
              </Select>
              
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="outline" size="sm" className="text-red-600 hover:text-red-700">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Delete Ticket</AlertDialogTitle>
                    <AlertDialogDescription>
                      Are you sure you want to delete this ticket? This action cannot be undone.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={onDeleteTicket} className="bg-red-600 hover:bg-red-700">
                      Delete
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          )}
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {ticket.messages.map((message, index) => (
          <div
            key={message.id}
            className={cn(
              "flex",
              message.isAdmin ? "justify-start" : "justify-end"
            )}
          >
            <div
              className={cn(
                "max-w-[70%] rounded-lg px-4 py-2 shadow-sm",
                message.isAdmin
                  ? "bg-gray-100 text-gray-900"
                  : "bg-blue-600 text-white"
              )}
            >
              <div className="flex items-center gap-2 mb-1">
                <span className={cn(
                  "text-xs font-medium",
                  message.isAdmin ? "text-gray-600" : "text-blue-100"
                )}>
                  {message.senderName}
                </span>
                {message.isAdmin && (
                  <Badge variant="outline" className="text-xs bg-blue-50 text-blue-700 border-blue-200">
                    Support
                  </Badge>
                )}
              </div>
              <p className="text-sm whitespace-pre-wrap">{message.content}</p>
              <p className={cn(
                "text-xs mt-2",
                message.isAdmin ? "text-gray-500" : "text-blue-100"
              )}>
                {formatMessageTime(message.timestamp)}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Input Area */}
      {ticket.status !== 'Closed' && (
        <div className="p-4 border-t bg-gray-50">
          <div className="flex gap-2">
            <Textarea
              placeholder={isAdmin ? "Type your reply..." : "Type your message..."}
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              className="flex-1 min-h-[60px] max-h-32 resize-none"
              rows={2}
            />
            <Button 
              onClick={handleSendMessage}
              disabled={!newMessage.trim()}
              className="self-end"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            Press Enter to send, Shift+Enter for new line
          </p>
        </div>
      )}

      {ticket.status === 'Closed' && (
        <div className="p-4 border-t bg-gray-100">
          <div className="flex items-center justify-center gap-2 text-gray-600">
            <CheckCircle className="h-4 w-4" />
            <span className="text-sm">This ticket has been closed</span>
          </div>
        </div>
      )}
    </div>
  );
}