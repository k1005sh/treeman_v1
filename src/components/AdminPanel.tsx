import * as React from 'react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { SiteContent } from '@/types';
import { toast } from 'sonner';
import { Save, Plus, Trash2, LogOut, Lock } from 'lucide-react';
import ImageUpload from '@/components/ImageUpload';

interface AdminPanelProps {
  content: SiteContent;
  onSave: (newContent: SiteContent) => void;
  onClose: () => void;
}

export default function AdminPanel({ content, onSave, onClose }: AdminPanelProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('treeman_admin_auth') === 'true';
  });
  const [password, setPassword] = useState('');
  const [editedContent, setEditedContent] = useState<SiteContent>(content);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'Sap123456.') {
      setIsAuthenticated(true);
      localStorage.setItem('treeman_admin_auth', 'true');
      toast.success('Welcome back, Admin!');
    } else {
      toast.error('Invalid password');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('treeman_admin_auth');
    toast.success('Logged out successfully');
  };

  const handleSave = () => {
    onSave(editedContent);
    toast.success('Changes saved successfully!');
  };

  if (!isAuthenticated) {
    return (
      <div className="fixed inset-0 z-[100] bg-zinc-950/50 backdrop-blur-sm flex items-center justify-center p-4">
        <Card className="w-full max-w-md border-zinc-200 shadow-2xl">
          <CardHeader className="text-center">
            <div className="mx-auto w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center mb-4">
              <Lock className="h-6 w-6 text-emerald-600" />
            </div>
            <CardTitle className="text-2xl font-bold tracking-tight">Admin Access</CardTitle>
            <CardDescription>Please enter your password to continue</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="h-12"
                />
              </div>
              <div className="flex gap-3">
                <Button type="button" variant="ghost" onClick={onClose} className="flex-1">
                  Cancel
                </Button>
                <Button type="submit" className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white">
                  Login
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[100] bg-zinc-50 overflow-y-auto">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-zinc-900">Admin Dashboard</h1>
            <p className="text-zinc-500">Edit your website content in real-time</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={handleLogout} className="gap-2">
              <LogOut className="h-4 w-4" /> Logout
            </Button>
            <Button onClick={handleSave} className="bg-emerald-600 hover:bg-emerald-700 text-white gap-2">
              <Save className="h-4 w-4" /> Save Changes
            </Button>
            <Button variant="ghost" onClick={onClose}>Close</Button>
          </div>
        </div>

        <Tabs defaultValue="hero" className="space-y-8">
          <TabsList className="bg-white border border-zinc-200 p-1 h-12">
            <TabsTrigger value="general">General</TabsTrigger>
            <TabsTrigger value="hero">Hero</TabsTrigger>
            <TabsTrigger value="about">About</TabsTrigger>
            <TabsTrigger value="contact">Contact</TabsTrigger>
          </TabsList>

          <TabsContent value="general">
            <Card>
              <CardHeader>
                <CardTitle>General Settings</CardTitle>
                <CardDescription>Global site settings and branding</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label>Brand Name</Label>
                  <Input
                    value={editedContent.general?.brandName || ''}
                    onChange={(e) => setEditedContent({
                      ...editedContent,
                      general: { ...(editedContent.general || {}), brandName: e.target.value }
                    })}
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="hero">
            <Card>
              <CardHeader>
                <CardTitle>Hero Section</CardTitle>
                <CardDescription>Main headline and background image</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label>Title</Label>
                  <Input
                    value={editedContent.hero.title}
                    onChange={(e) => setEditedContent({
                      ...editedContent,
                      hero: { ...editedContent.hero, title: e.target.value }
                    })}
                  />
                </div>
                <ImageUpload
                  label="Background Image"
                  value={editedContent.hero.imageUrl}
                  onChange={(url) => setEditedContent({
                    ...editedContent,
                    hero: { ...editedContent.hero, imageUrl: url }
                  })}
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="about">
            <Card>
              <CardHeader>
                <CardTitle>About Section</CardTitle>
                <CardDescription>Manage your philosophy items in a grid layout</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label>Section Title</Label>
                  <Input
                    value={editedContent.about.title}
                    onChange={(e) => setEditedContent({
                      ...editedContent,
                      about: { ...editedContent.about, title: e.target.value }
                    })}
                  />
                </div>

                <div className="space-y-4 pt-4">
                  <div className="flex justify-between items-center">
                    <Label className="text-lg font-semibold">Grid Items</Label>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        const newItem = {
                          id: Math.random().toString(36).substr(2, 9),
                          title: 'New Item',
                          description: 'Description here...',
                          imageUrl: '',
                          linkUrl: '#'
                        };
                        setEditedContent({
                          ...editedContent,
                          about: { ...editedContent.about, items: [...editedContent.about.items, newItem] }
                        });
                      }}
                    >
                      <Plus className="h-4 w-4 mr-2" /> Add Item
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 gap-6">
                    {editedContent.about.items.map((item, index) => (
                      <div key={item.id} className="border rounded-xl p-6 space-y-4 bg-zinc-50/50 relative group">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="absolute top-2 right-2 text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                          onClick={() => {
                            const newItems = editedContent.about.items.filter(i => i.id !== item.id);
                            setEditedContent({
                              ...editedContent,
                              about: { ...editedContent.about, items: newItems }
                            });
                          }}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label>Item Title</Label>
                            <Input
                              value={item.title}
                              onChange={(e) => {
                                const newItems = [...editedContent.about.items];
                                newItems[index].title = e.target.value;
                                setEditedContent({
                                  ...editedContent,
                                  about: { ...editedContent.about, items: newItems }
                                });
                              }}
                            />
                          </div>
                          <div className="space-y-2">
                            <Label>Link URL</Label>
                            <Input
                              value={item.linkUrl}
                              onChange={(e) => {
                                const newItems = [...editedContent.about.items];
                                newItems[index].linkUrl = e.target.value;
                                setEditedContent({
                                  ...editedContent,
                                  about: { ...editedContent.about, items: newItems }
                                });
                              }}
                              placeholder="#section or https://..."
                            />
                          </div>
                        </div>
                        <ImageUpload
                          label="Item Image"
                          value={item.imageUrl}
                          onChange={(url) => {
                            const newItems = [...editedContent.about.items];
                            newItems[index].imageUrl = url;
                            setEditedContent({
                              ...editedContent,
                              about: { ...editedContent.about, items: newItems }
                            });
                          }}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="contact">
            <Card>
              <CardHeader>
                <CardTitle>Contact Information</CardTitle>
                <CardDescription>Footer contact details</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label>Email</Label>
                  <Input
                    value={editedContent.contact.email}
                    onChange={(e) => setEditedContent({
                      ...editedContent,
                      contact: { ...editedContent.contact, email: e.target.value }
                    })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Phone</Label>
                  <Input
                    value={editedContent.contact.phone}
                    onChange={(e) => setEditedContent({
                      ...editedContent,
                      contact: { ...editedContent.contact, phone: e.target.value }
                    })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Address</Label>
                  <Input
                    value={editedContent.contact.address}
                    onChange={(e) => setEditedContent({
                      ...editedContent,
                      contact: { ...editedContent.contact, address: e.target.value }
                    })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Footer Description</Label>
                  <Textarea
                    value={editedContent.contact?.footerDescription || ''}
                    onChange={(e) => setEditedContent({
                      ...editedContent,
                      contact: { ...(editedContent.contact || {}), footerDescription: e.target.value }
                    })}
                  />
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <Label>Social Links</Label>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        const newLinks = [
                          ...(editedContent.contact.socialLinks || []),
                          { id: Math.random().toString(36).substr(2, 9), platform: 'Instagram', url: '' }
                        ];
                        setEditedContent({
                          ...editedContent,
                          contact: { ...editedContent.contact, socialLinks: newLinks }
                        });
                      }}
                    >
                      <Plus className="h-4 w-4 mr-2" /> Add Link
                    </Button>
                  </div>
                  {(editedContent.contact.socialLinks || []).map((link, index) => (
                    <div key={link.id} className="flex gap-3 items-end border p-4 rounded-lg">
                      <div className="flex-1 space-y-2">
                        <Label>Platform</Label>
                        <select
                          className="w-full h-10 px-3 rounded-md border border-zinc-200 bg-white text-sm"
                          value={link.platform}
                          onChange={(e) => {
                            const newLinks = [...editedContent.contact.socialLinks];
                            newLinks[index].platform = e.target.value as any;
                            setEditedContent({
                              ...editedContent,
                              contact: { ...editedContent.contact, socialLinks: newLinks }
                            });
                          }}
                        >
                          <option value="Instagram">Instagram</option>
                          <option value="Facebook">Facebook</option>
                          <option value="Twitter">Twitter</option>
                          <option value="Youtube">Youtube</option>
                        </select>
                      </div>
                      <div className="flex-[2] space-y-2">
                        <Label>URL</Label>
                        <Input
                          value={link.url}
                          onChange={(e) => {
                            const newLinks = [...editedContent.contact.socialLinks];
                            newLinks[index].url = e.target.value;
                            setEditedContent({
                              ...editedContent,
                              contact: { ...editedContent.contact, socialLinks: newLinks }
                            });
                          }}
                          placeholder="https://..."
                        />
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-red-500"
                        onClick={() => {
                          const newLinks = editedContent.contact.socialLinks.filter(l => l.id !== link.id);
                          setEditedContent({
                            ...editedContent,
                            contact: { ...editedContent.contact, socialLinks: newLinks }
                          });
                        }}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
