import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { useToast } from '@/hooks/use-toast';
import {
  FolderOpen,
  Users,
  Mail,
  MessageSquare,
  Plus,
  Trash2,
  ArrowLeft,
  Upload,
} from 'lucide-react';
import { projects, clients, contactSubmissions, subscribers } from '@/data/mockData';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import { addClient, addProject, deleteClient, deleteProject, getClients, getProjects, getResponses, getSubscribers } from '../features/admin/adminSlice';

const AdminPanel = () => {
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState('projects');
  
  const [projectsList, setProjectsList] = useState(projects);
  const [clientsList, setClientsList] = useState(clients);
  const [contacts] = useState(contactSubmissions);
  // const [subscribersList] = useState(subscribers);

  // New project form
  const [newProject, setNewProject] = useState({
    name: '',
    category: '',
    description: '',
    location: '',
    image: '',
  });

  // New client form
  const [newClient, setNewClient] = useState({
    name: '',
    designation: '',
    description: '',
    image: '',
  });

  const dispatch = useDispatch();

  const {rprojects} = useSelector(state => state.admin);
  const {rclients} = useSelector(state => state.admin);
  const {responses} = useSelector(state => state.admin);
  const {subscribers} = useSelector(state => state.admin);

  useEffect(() => {
    dispatch(getProjects());
    dispatch(getClients());
    dispatch(getResponses());
    dispatch(getSubscribers());
  } , [])

  // console.log(rprojects)
  // console.log(rclients)

  const handleAddProject = (e) => {
    e.preventDefault();
    const project = {
      id: projectsList.length + 1,
      ...newProject,
      image: newProject.image || 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=400',
    };

    const formData = {
      imageUrl: project.image,
      name: project.name,
      description: project.description
    }
    // console.log(formData)
    dispatch(addProject(formData));
    // setProjectsList([...projectsList, project]);
    setNewProject({ name: '', category: '', description: '', location: '', image: '' });
    toast({
      title: "Project Added",
      description: "New project has been added successfully.",
    });
  };

  const handleAddClient = (e) => {
    e.preventDefault();
    const client = {
      id: clientsList.length + 1,
      ...newClient,
      image: newClient.image || 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200',
    };
    const formData = {
      name : client.name,
      description : client.description,
      imageUrl : client.image
    }
    
    dispatch(addClient(formData));
    
    // setClientsList([...clientsList, client]);
    setNewClient({ name: '', designation: '', description: '', image: '' });
    toast({
      title: "Client Added",
      description: "New client has been added successfully.",
    });
  };

  const handleDeleteProject = async (id) => {
    // setProjectsList(projectsList.filter((p) => p.id !== id));
    await dispatch(deleteProject(id));
    dispatch(getProjects());
    toast({
      title: "Project Deleted",
      description: "Project has been removed.",
      variant: "destructive",
    });
  };

  const handleDeleteClient = async (cid) => {
    // setClientsList(clientsList.filter((c) => c.id !== id));
    await dispatch(deleteClient(cid));
    dispatch(getClients());
    toast({
      title: "Client Deleted",
      description: "Client has been removed.",
      variant: "destructive",
    });
  };

  const tabs = [
    { id: 'projects', label: 'Projects', icon: FolderOpen },
    { id: 'clients', label: 'Clients', icon: Users },
    { id: 'contacts', label: 'Contact Form', icon: MessageSquare },
    { id: 'subscribers', label: 'Subscribers', icon: Mail },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border sticky top-0 z-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Link to="/">
                <Button variant="ghost" size="sm">
                  <ArrowLeft size={18} className="mr-2" />
                  Back to Site
                </Button>
              </Link>
              <h1 className="text-xl font-display font-bold text-foreground">
                Admin Panel
              </h1>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className="lg:w-64 shrink-0">
            <nav className="bg-card rounded-xl p-4 shadow-card sticky top-24">
              <ul className="space-y-2">
                {tabs.map((tab) => (
                  <li key={tab.id}>
                    <button
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                        activeTab === tab.id
                          ? 'bg-accent text-accent-foreground'
                          : 'text-muted-foreground hover:bg-secondary'
                      }`}
                    >
                      <tab.icon size={20} />
                      <span className="font-medium">{tab.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          {/* Main Content */}
          <main className="flex-1 min-w-0">
            {/* Projects Tab */}
            {activeTab === 'projects' && (
              <div className="space-y-8">
                <div className="bg-card rounded-xl p-6 shadow-card">
                  <h2 className="text-xl font-display font-bold text-foreground mb-6 flex items-center gap-2">
                    <Plus size={20} className="text-accent" />
                    Add New Project
                  </h2>
                  <form onSubmit={handleAddProject} className="grid md:grid-cols-2 gap-4">
                    <Input
                      placeholder="Project Name"
                      value={newProject.name}
                      onChange={(e) => setNewProject({ ...newProject, name: e.target.value })}
                      required
                    />
                    
                    <Input
                      placeholder="Image URL (optional)"
                      value={newProject.image}
                      onChange={(e) => setNewProject({ ...newProject, image: e.target.value })}
                    />
                    <div className="md:col-span-2">
                      <Textarea
                        placeholder="Project Description"
                        value={newProject.description}
                        onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                        required
                        rows={3}
                      />
                    </div>
                    <div className="md:col-span-2">
                      <Button type="submit" variant="accent">
                        <Upload size={18} className="mr-2" />
                        Add Project
                      </Button>
                    </div>
                  </form>
                </div>

                <div className="bg-card rounded-xl shadow-card overflow-hidden">
                  <div className="p-6 border-b border-border">
                    <h2 className="text-xl font-display font-bold text-foreground">
                      All Projects ({rprojects?.length})
                    </h2>
                  </div>
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Image</TableHead>
                          <TableHead>Name</TableHead>
                          <TableHead>Description</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {rprojects.map((project) => (
                          <TableRow key={project._id}>
                            <TableCell>
                              <img
                                src={project.imageUrl}
                                alt={project.name}
                                className="w-16 h-12 object-cover rounded-lg"
                              />
                            </TableCell>
                            <TableCell className="font-medium">{project.name}</TableCell>
                            <TableCell className="text-muted-foreground">{project.description}</TableCell>
                            <TableCell className="text-right">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleDeleteProject(project._id)}
                                className="text-destructive hover:text-destructive"
                              >
                                <Trash2 size={16} />
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </div>
              </div>
            )}

            {/* Clients Tab */}
            {activeTab === 'clients' && (
              <div className="space-y-8">
                <div className="bg-card rounded-xl p-6 shadow-card">
                  <h2 className="text-xl font-display font-bold text-foreground mb-6 flex items-center gap-2">
                    <Plus size={20} className="text-accent" />
                    Add New Client
                  </h2>
                  <form onSubmit={handleAddClient} className="grid md:grid-cols-2 gap-4">
                    <Input
                      placeholder="Client Name"
                      value={newClient.name}
                      onChange={(e) => setNewClient({ ...newClient, name: e.target.value })}
                      required
                    />
                    
                    <Input
                      placeholder="Image URL (optional)"
                      value={newClient.image}
                      onChange={(e) => setNewClient({ ...newClient, image: e.target.value })}
                      className="md:col-span-2"
                    />
                    <div className="md:col-span-2">
                      <Textarea
                        placeholder="Client Testimonial"
                        value={newClient.description}
                        onChange={(e) => setNewClient({ ...newClient, description: e.target.value })}
                        required
                        rows={3}
                      />
                    </div>
                    <div className="md:col-span-2">
                      <Button type="submit" variant="accent">
                        <Upload size={18} className="mr-2" />
                        Add Client
                      </Button>
                    </div>
                  </form>
                </div>

                <div className="bg-card rounded-xl shadow-card overflow-hidden">
                  <div className="p-6 border-b border-border">
                    <h2 className="text-xl font-display font-bold text-foreground">
                      All Clients ({rclients.length})
                    </h2>
                  </div>
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Image</TableHead>
                          <TableHead>Name</TableHead>
                          <TableHead>Testimonial</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {rclients.map((client) => (
                          <TableRow key={client._id}>
                            <TableCell>
                              <img
                                src={client.imageUrl}
                                alt={client.name}
                                className="w-12 h-12 object-cover rounded-full"
                              />
                            </TableCell>
                            <TableCell className="font-medium">{client.name}</TableCell>
                            <TableCell className="text-muted-foreground">{client.description}</TableCell>
                           
                            <TableCell className="text-right">
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleDeleteClient(client._id)}
                                className="text-destructive hover:text-destructive"
                              >
                                <Trash2 size={16} />
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </div>
              </div>
            )}

            {/* Contacts Tab */}
            {activeTab === 'contacts' && (
              <div className="bg-card rounded-xl shadow-card overflow-hidden">
                <div className="p-6 border-b border-border">
                  <h2 className="text-xl font-display font-bold text-foreground">
                    Contact Form Submissions ({responses.length})
                  </h2>
                </div>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Full Name</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Mobile</TableHead>
                        <TableHead>City</TableHead>
                        <TableHead>Date</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {responses.map((response) => (
                        <TableRow key={response._id}>
                          <TableCell className="font-medium">{response.name}</TableCell>
                          <TableCell className="text-muted-foreground">{response.email}</TableCell>
                          <TableCell className="text-muted-foreground">{response.number}</TableCell>
                          <TableCell className="text-muted-foreground">{response.city}</TableCell>
                          <TableCell className="text-muted-foreground">{response.createdAt}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
            )}

            {/* Subscribers Tab */}
            {activeTab === 'subscribers' && (
              <div className="bg-card rounded-xl shadow-card overflow-hidden">
                <div className="p-6 border-b border-border">
                  <h2 className="text-xl font-display font-bold text-foreground">
                    Newsletter Subscribers ({subscribers.length})
                  </h2>
                </div>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>#</TableHead>
                        <TableHead>Email Address</TableHead>
                        <TableHead>Subscribed On</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {subscribers.map((subscriber, index) => (
                        <TableRow key={subscriber.id}>
                          <TableCell className="font-medium">{index + 1}</TableCell>
                          <TableCell className="text-muted-foreground">{subscriber.email}</TableCell>
                          <TableCell className="text-muted-foreground">{subscriber.createdAt}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
