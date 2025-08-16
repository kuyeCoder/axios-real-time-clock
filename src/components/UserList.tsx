import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Clock, MapPin, Phone, Mail, Globe, Building } from 'lucide-react';

interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
  };
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
}

const UserList: React.FC = () => {
  const [listOfUser, setListOfUser] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    // Fetch users from JSONPlaceholder API
    const fetchUsers = async () => {
      try {
        const response = await axios.get('https://jsonplaceholder.typicode.com/users');
        setListOfUser(response.data);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching users:', error);
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  useEffect(() => {
    // Real-time clock
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour12: true,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/10 flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-primary border-t-transparent mx-auto"></div>
          <p className="text-muted-foreground">Loading users...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-accent/10">
      {/* Header with Real-time Clock */}
      <div className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                User Directory
              </h1>
              <p className="text-muted-foreground mt-2">
                Real-time user directory with live clock
              </p>
            </div>
            <div className="text-center space-y-2">
              <div className="flex items-center justify-center space-x-2 text-primary">
                <Clock className="h-5 w-5" />
                <span className="text-2xl font-mono font-bold">
                  {formatTime(currentTime)}
                </span>
              </div>
              <p className="text-sm text-muted-foreground">
                {formatDate(currentTime)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* User Grid */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {listOfUser.map((user) => (
            <Card key={user.id} className="group hover:shadow-lg transition-all duration-300 hover:scale-[1.02] border-border/50 bg-card/50 backdrop-blur-sm">
              <CardHeader className="pb-4">
                <div className="flex items-center space-x-4">
                  <Avatar className="h-16 w-16 ring-2 ring-primary/20">
                    <AvatarImage 
                      src={`https://images.unsplash.com/photo-${1500000000000 + user.id}?w=100&h=100&fit=crop&crop=face`} 
                      alt={user.name}
                    />
                    <AvatarFallback className="bg-primary/10 text-primary font-semibold text-lg">
                      {getInitials(user.name)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <CardTitle className="text-xl group-hover:text-primary transition-colors">
                      {user.name}
                    </CardTitle>
                    <Badge variant="secondary" className="mt-1">
                      @{user.username}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center space-x-3 text-sm">
                    <Mail className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                    <span className="truncate">{user.email}</span>
                  </div>
                  
                  <div className="flex items-center space-x-3 text-sm">
                    <Phone className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                    <span>{user.phone}</span>
                  </div>
                  
                  <div className="flex items-center space-x-3 text-sm">
                    <Globe className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                    <span className="truncate">{user.website}</span>
                  </div>
                  
                  <div className="flex items-start space-x-3 text-sm">
                    <MapPin className="h-4 w-4 text-muted-foreground flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">
                      {user.address.street}, {user.address.suite}<br />
                      {user.address.city} {user.address.zipcode}
                    </span>
                  </div>
                  
                  <div className="pt-3 border-t border-border/50">
                    <div className="flex items-center space-x-3 text-sm">
                      <Building className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                      <div>
                        <p className="font-medium">{user.company.name}</p>
                        <p className="text-muted-foreground text-xs italic">
                          "{user.company.catchPhrase}"
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-16 border-t bg-background/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 py-8 text-center">
          <p className="text-muted-foreground">
            Displaying {listOfUser.length} users from JSONPlaceholder API
          </p>
          <p className="text-xs text-muted-foreground mt-2">
            Last updated: {formatTime(currentTime)}
          </p>
        </div>
      </footer>
    </div>
  );
};

export default UserList;