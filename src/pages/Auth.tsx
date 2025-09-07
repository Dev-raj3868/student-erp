import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PasswordInput } from '@/components/PasswordInput';
import { BookOpen, Shield, Users, GraduationCap, Sparkles, Star } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const Auth = () => {
  const navigate = useNavigate();
  const { signIn, signUp } = useAuth();
  const { toast } = useToast();
  
  const [loading, setLoading] = useState(false);
  const [selectedRole, setSelectedRole] = useState<'admin' | 'staff' | 'student'>('student');
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [signupData, setSignupData] = useState({
    email: '',
    password: '',
    firstName: '',
    lastName: '',
    phone: '',
    dateOfBirth: '',
    address: ''
  });

  const roles = [
    { id: 'admin' as const, title: 'Administrator', icon: Shield, description: 'Full system access' },
    { id: 'staff' as const, title: 'Staff Member', icon: Users, description: 'Data entry and processing' },
    { id: 'student' as const, title: 'Student', icon: GraduationCap, description: 'View records and information' }
  ];

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    const { error } = await signIn(loginData.email, loginData.password, selectedRole);
    
    if (error) {
      toast({
        title: "Login Failed",
        description: error.message,
        variant: "destructive"
      });
    } else {
      toast({
        title: "Welcome back!",
        description: "You have successfully logged in."
      });
      // Let the auth context redirect based on actual user role
      navigate('/dashboard');
    }
    
    setLoading(false);
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    const { error } = await signUp(signupData.email, signupData.password, {
      firstName: signupData.firstName,
      lastName: signupData.lastName,
    }, selectedRole);
    
    if (error) {
      toast({
        title: "Signup Failed",
        description: error.message,
        variant: "destructive"
      });
    } else {
      toast({
        title: "Account Created!",
        description: "Please check your email to verify your account."
      });
    }
    
    setLoading(false);
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-500 to-white" 
         style={{ backgroundSize: '400% 400%' }}>
      
      {/* Blue and White Background Overlay */}
      <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 via-transparent to-white/30 opacity-80 animate-pulse-glow"></div>
      
      {/* Blue Light Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-transparent via-blue-400/50 to-transparent animate-aurora" style={{ animationDelay: '0s' }}></div>
        <div className="absolute top-20 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-aurora" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-40 left-0 w-full h-1.5 bg-gradient-to-r from-transparent via-blue-300/60 to-transparent animate-aurora" style={{ animationDelay: '4s' }}></div>
      </div>
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-gradient-to-br from-blue-400/20 to-white/20 rounded-full animate-floating blur-sm" style={{ animationDelay: '0s' }}></div>
        <div className="absolute top-3/4 right-1/4 w-24 h-24 bg-gradient-to-br from-white/15 to-blue-600/15 rounded-full animate-floating blur-sm" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-3/4 w-20 h-20 bg-gradient-to-br from-blue-300/25 to-white/25 rounded-full animate-floating blur-sm" style={{ animationDelay: '4s' }}></div>
        <div className="absolute top-3/4 left-1/2 w-16 h-16 bg-gradient-to-br from-blue-500/20 to-white/20 rounded-full animate-floating blur-sm" style={{ animationDelay: '6s' }}></div>
        
        {/* Floating Icons */}
        <Sparkles className="absolute top-1/3 right-1/3 h-6 w-6 text-blue-300/60 animate-floating drop-shadow-lg" style={{ animationDelay: '1s' }} />
        <Star className="absolute bottom-1/3 left-1/3 h-5 w-5 text-white/50 animate-floating drop-shadow-lg" style={{ animationDelay: '3s' }} />
        <BookOpen className="absolute top-1/6 left-1/6 h-4 w-4 text-blue-200/40 animate-floating drop-shadow-lg" style={{ animationDelay: '5s' }} />
        
        {/* Rotating Elements */}
        <div className="absolute top-1/5 right-1/5 w-8 h-8 border border-white/20 rounded-full animate-rotate-slow"></div>
        <div className="absolute bottom-1/5 right-2/5 w-6 h-6 border border-blue-400/30 rounded-full animate-rotate-slow" style={{ animationDelay: '10s' }}></div>
      </div>
      
      <div className="relative z-10 min-h-screen flex items-center justify-center p-6">
        <div className="w-full max-w-md animate-slide-up">
          <div className="text-center mb-8 animate-scale-in">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="relative group">
                <BookOpen className="h-12 w-12 text-white animate-pulse-glow drop-shadow-xl" />
                <div className="absolute inset-0 h-12 w-12 bg-gradient-to-r from-cyan-400/30 to-purple-600/30 rounded-full blur-xl animate-pulse-glow"></div>
                <div className="absolute -inset-2 bg-gradient-to-r from-cyan-400/20 to-purple-600/20 rounded-full blur-lg opacity-75 group-hover:opacity-100 transition-opacity"></div>
              </div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-white via-blue-100 to-blue-200 bg-clip-text text-transparent drop-shadow-2xl animate-pulse-glow">
                EduManage Pro
              </h1>
            </div>
            <p className="text-white/90 text-lg drop-shadow-lg animate-fade-in" style={{ animationDelay: '0.3s' }}>
              Experience the future of education management
            </p>
          </div>

        <Card className="backdrop-blur-xl bg-white/10 border border-white/20 shadow-glass animate-scale-in hover:shadow-neon transition-all duration-500" style={{ animationDelay: '0.2s' }}>
          <CardHeader className="text-center">
            <CardTitle className="text-2xl bg-gradient-to-r from-white via-blue-100 to-blue-200 bg-clip-text text-transparent animate-pulse-glow">
              Welcome Back
            </CardTitle>
            <CardDescription className="text-white/80 animate-fade-in" style={{ animationDelay: '0.4s' }}>
              Login or create your account to continue
            </CardDescription>
          </CardHeader>
          <CardContent>
            {/* Role Selection */}
            <div className="mb-6 animate-fade-in" style={{ animationDelay: '0.5s' }}>
              <Label className="text-base font-medium mb-3 block text-white/90">Select Your Role</Label>
              <div className="grid grid-cols-3 gap-2">
                {roles.map((role, index) => (
                  <Button
                    key={role.id}
                    variant={selectedRole === role.id ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedRole(role.id)}
                    className={`flex flex-col items-center gap-1 h-auto py-3 transition-all duration-300 hover:scale-105 animate-fade-in ${
                      selectedRole === role.id 
                        ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-neon' 
                        : 'bg-white/10 border-white/30 text-white/90 hover:bg-white/20'
                    }`}
                    style={{ animationDelay: `${0.6 + index * 0.1}s` }}
                  >
                    <role.icon className="h-4 w-4" />
                    <span className="text-xs">{role.title}</span>
                  </Button>
                ))}
              </div>
              <p className="text-xs text-white/70 mt-2 animate-fade-in" style={{ animationDelay: '0.9s' }}>
                {roles.find(r => r.id === selectedRole)?.description}
              </p>
            </div>
            <Tabs defaultValue="login" className="w-full animate-fade-in" style={{ animationDelay: '0.7s' }}>
              <TabsList className="grid w-full grid-cols-2 bg-white/10 border-white/20">
                <TabsTrigger value="login" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-blue-600 data-[state=active]:text-white text-white/80 hover:text-white transition-all">Login</TabsTrigger>
                <TabsTrigger value="signup" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-blue-600 data-[state=active]:text-white text-white/80 hover:text-white transition-all">Sign Up</TabsTrigger>
              </TabsList>
              
              <TabsContent value="login">
                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="login-email">Email</Label>
                    <Input
                      id="login-email"
                      type="email"
                      placeholder="Enter your email"
                      value={loginData.email}
                      onChange={(e) => setLoginData({...loginData, email: e.target.value})}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="login-password">Password</Label>
                    <PasswordInput
                      id="login-password"
                      placeholder="Enter your password"
                      value={loginData.password}
                      onChange={(e) => setLoginData({...loginData, password: e.target.value})}
                      required
                    />
                  </div>
                  <Button type="submit" className="w-full" disabled={loading}>
                    {loading ? 'Signing In...' : 'Sign In'}
                  </Button>
                </form>
              </TabsContent>
              
              <TabsContent value="signup">
                <form onSubmit={handleSignup} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="signup-firstname">First Name</Label>
                      <Input
                        id="signup-firstname"
                        placeholder="First name"
                        value={signupData.firstName}
                        onChange={(e) => setSignupData({...signupData, firstName: e.target.value})}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="signup-lastname">Last Name</Label>
                      <Input
                        id="signup-lastname"
                        placeholder="Last name"
                        value={signupData.lastName}
                        onChange={(e) => setSignupData({...signupData, lastName: e.target.value})}
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="signup-email">Email</Label>
                    <Input
                      id="signup-email"
                      type="email"
                      placeholder="Enter your email"
                      value={signupData.email}
                      onChange={(e) => setSignupData({...signupData, email: e.target.value})}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="signup-password">Password</Label>
                    <PasswordInput
                      id="signup-password"
                      placeholder="Create a password"
                      value={signupData.password}
                      onChange={(e) => setSignupData({...signupData, password: e.target.value})}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="signup-phone">Phone (Optional)</Label>
                    <Input
                      id="signup-phone"
                      type="tel"
                      placeholder="Phone number"
                      value={signupData.phone}
                      onChange={(e) => setSignupData({...signupData, phone: e.target.value})}
                    />
                  </div>
                  <Button type="submit" className="w-full" disabled={loading}>
                    {loading ? 'Creating Account...' : 'Create Account'}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
        </div>
      </div>
    </div>
  );
};

export default Auth;