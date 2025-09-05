import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PasswordInput } from '@/components/PasswordInput';
import VoiceToText from '@/components/VoiceToText';
import OCRAutoFill from '@/components/OCRAutoFill';
import { BookOpen, Shield, Users, GraduationCap, Sparkles, Star, Brain, Zap, Waves } from 'lucide-react';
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
    <div className="min-h-screen relative overflow-hidden animate-aurora-shift" 
         style={{ 
           background: 'var(--gradient-aurora)',
           backgroundSize: '400% 400%'
         }}>
      {/* Advanced Animated Background Elements */}
      <div className="absolute inset-0">
        {/* Floating Particles */}
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-white/20 rounded-full animate-particle-float"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.8}s`,
              animationDuration: `${8 + Math.random() * 4}s`
            }}
          />
        ))}
        
        {/* Larger Floating Elements */}
        <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-white/10 rounded-full animate-floating blur-xl" style={{ animationDelay: '0s' }}></div>
        <div className="absolute top-3/4 right-1/4 w-24 h-24 bg-white/5 rounded-full animate-floating blur-lg" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-3/4 w-20 h-20 bg-white/15 rounded-full animate-floating blur-md" style={{ animationDelay: '4s' }}></div>
        <div className="absolute top-1/6 right-1/2 w-16 h-16 bg-white/8 rounded-full animate-floating blur-sm" style={{ animationDelay: '1.5s' }}></div>
        
        {/* Animated Icons */}
        <Sparkles className="absolute top-1/3 right-1/3 h-6 w-6 text-white/30 animate-floating animate-pulse-glow" style={{ animationDelay: '1s' }} />
        <Star className="absolute bottom-1/3 left-1/3 h-5 w-5 text-white/20 animate-floating animate-pulse-glow" style={{ animationDelay: '3s' }} />
        <Brain className="absolute top-1/5 left-1/6 h-4 w-4 text-white/25 animate-floating animate-pulse-glow" style={{ animationDelay: '2.5s' }} />
        <Zap className="absolute bottom-1/4 right-1/6 h-5 w-5 text-white/30 animate-floating animate-pulse-glow" style={{ animationDelay: '4.5s' }} />
        <Waves className="absolute top-2/3 left-1/2 h-4 w-4 text-white/20 animate-floating animate-pulse-glow" style={{ animationDelay: '6s' }} />
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-black/10"></div>
      </div>
      
      <div className="relative z-10 min-h-screen flex items-center justify-center p-6">
        <div className="w-full max-w-md animate-fade-in">
          <div className="text-center mb-8 animate-scale-in">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="relative">
                <BookOpen className="h-12 w-12 text-white animate-pulse-glow" />
                <div className="absolute inset-0 h-12 w-12 bg-white/30 rounded-full blur-xl animate-pulse-glow"></div>
                <div className="absolute -inset-2 h-16 w-16 bg-gradient-to-r from-white/10 to-white/5 rounded-full blur-2xl animate-pulse-glow"></div>
              </div>
              <div>
                <h1 className="text-4xl font-bold text-white drop-shadow-2xl animate-pulse-glow">EduManage Pro</h1>
                <div className="flex items-center justify-center gap-1 mt-1">
                  <Brain className="h-4 w-4 text-white/80" />
                  <span className="text-white/80 text-sm font-medium">AI-Powered Platform</span>
                  <Sparkles className="h-4 w-4 text-white/80" />
                </div>
              </div>
            </div>
            <p className="text-white/90 text-lg animate-fade-in" style={{ animationDelay: '0.3s' }}>
              Experience the future of education management with advanced AI features
            </p>
            <div className="flex items-center justify-center gap-4 mt-3 text-white/70 text-sm animate-fade-in" style={{ animationDelay: '0.6s' }}>
              <span className="flex items-center gap-1">
                <Zap className="h-3 w-3" /> Voice Input
              </span>
              <span className="flex items-center gap-1">
                <Brain className="h-3 w-3" /> OCR Auto-fill
              </span>
              <span className="flex items-center gap-1">
                <Sparkles className="h-3 w-3" /> Smart Notifications
              </span>
            </div>
          </div>

        <Card className="backdrop-blur-lg bg-white/90 shadow-2xl border border-white/20 animate-scale-in relative overflow-hidden" style={{ animationDelay: '0.2s' }}>
          {/* Card Background Effects */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-white/10"></div>
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-secondary to-accent animate-gradient-shift"></div>
          <CardHeader className="text-center relative z-10">
            <CardTitle className="text-2xl bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent animate-pulse-glow">
              Welcome Back
            </CardTitle>
            <CardDescription className="text-muted-foreground">
              Login or create your account to continue with AI-enhanced features
            </CardDescription>
          </CardHeader>
          <CardContent className="relative z-10">
            {/* Role Selection */}
            <div className="mb-6">
              <Label className="text-base font-medium mb-3 block">Select Your Role</Label>
              <div className="grid grid-cols-3 gap-2">
                {roles.map((role) => (
                  <Button
                    key={role.id}
                    variant={selectedRole === role.id ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedRole(role.id)}
                    className="flex flex-col items-center gap-1 h-auto py-3"
                  >
                    <role.icon className="h-4 w-4" />
                    <span className="text-xs">{role.title}</span>
                  </Button>
                ))}
              </div>
              <p className="text-xs text-muted-foreground mt-2">
                {roles.find(r => r.id === selectedRole)?.description}
              </p>
            </div>
            <Tabs defaultValue="login" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="login">Login</TabsTrigger>
                <TabsTrigger value="signup">Sign Up</TabsTrigger>
              </TabsList>
              
              <TabsContent value="login">
                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="login-email">Email</Label>
                      <VoiceToText 
                        onTranscript={(text) => setLoginData({...loginData, email: text.trim()})}
                      />
                    </div>
                    <Input
                      id="login-email"
                      type="email"
                      placeholder="Enter your email or speak"
                      value={loginData.email}
                      onChange={(e) => setLoginData({...loginData, email: e.target.value})}
                      className="transition-all duration-300 hover:shadow-md focus:shadow-lg"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="login-password">Password</Label>
                      <VoiceToText 
                        onTranscript={(text) => setLoginData({...loginData, password: text.trim()})}
                      />
                    </div>
                    <PasswordInput
                      id="login-password"
                      placeholder="Enter your password or speak"
                      value={loginData.password}
                      onChange={(e) => setLoginData({...loginData, password: e.target.value})}
                      className="transition-all duration-300 hover:shadow-md focus:shadow-lg"
                      required
                    />
                  </div>
                  <Button 
                    type="submit" 
                    className="w-full transition-all duration-300 hover:scale-105 hover:shadow-lg animate-pulse-glow" 
                    disabled={loading}
                  >
                    {loading ? (
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Signing In...
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <Zap className="h-4 w-4" />
                        Sign In with AI
                      </div>
                    )}
                  </Button>
                </form>
              </TabsContent>
              
              <TabsContent value="signup">
                {/* OCR Auto-fill Section */}
                <div className="mb-4 p-3 bg-muted/30 rounded-lg border animate-fade-in">
                  <h4 className="text-sm font-medium mb-2 flex items-center gap-2">
                    <Brain className="h-4 w-4 text-primary" />
                    Smart Auto-Fill
                  </h4>
                  <OCRAutoFill
                    onTextExtracted={(text) => console.log('Extracted text:', text)}
                    onDataExtracted={(data) => {
                      setSignupData(prev => ({
                        ...prev,
                        firstName: data.firstName || prev.firstName,
                        lastName: data.lastName || prev.lastName,
                        email: data.email || prev.email,
                        phone: data.phone || prev.phone,
                        address: data.address || prev.address,
                        dateOfBirth: data.dateOfBirth || prev.dateOfBirth
                      }));
                      toast({
                        title: "Auto-fill Complete",
                        description: "Form has been filled with extracted data!",
                      });
                    }}
                  />
                </div>
                
                <form onSubmit={handleSignup} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="signup-firstname">First Name</Label>
                        <VoiceToText 
                          onTranscript={(text) => setSignupData({...signupData, firstName: text.trim()})}
                        />
                      </div>
                      <Input
                        id="signup-firstname"
                        placeholder="First name or speak"
                        value={signupData.firstName}
                        onChange={(e) => setSignupData({...signupData, firstName: e.target.value})}
                        className="transition-all duration-300 hover:shadow-md focus:shadow-lg"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <Label htmlFor="signup-lastname">Last Name</Label>
                        <VoiceToText 
                          onTranscript={(text) => setSignupData({...signupData, lastName: text.trim()})}
                        />
                      </div>
                      <Input
                        id="signup-lastname"
                        placeholder="Last name or speak"
                        value={signupData.lastName}
                        onChange={(e) => setSignupData({...signupData, lastName: e.target.value})}
                        className="transition-all duration-300 hover:shadow-md focus:shadow-lg"
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="signup-email">Email</Label>
                      <VoiceToText 
                        onTranscript={(text) => setSignupData({...signupData, email: text.trim()})}
                      />
                    </div>
                    <Input
                      id="signup-email"
                      type="email"
                      placeholder="Enter your email or speak"
                      value={signupData.email}
                      onChange={(e) => setSignupData({...signupData, email: e.target.value})}
                      className="transition-all duration-300 hover:shadow-md focus:shadow-lg"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="signup-password">Password</Label>
                      <VoiceToText 
                        onTranscript={(text) => setSignupData({...signupData, password: text.trim()})}
                      />
                    </div>
                    <PasswordInput
                      id="signup-password"
                      placeholder="Create a password or speak"
                      value={signupData.password}
                      onChange={(e) => setSignupData({...signupData, password: e.target.value})}
                      className="transition-all duration-300 hover:shadow-md focus:shadow-lg"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="signup-phone">Phone (Optional)</Label>
                      <VoiceToText 
                        onTranscript={(text) => setSignupData({...signupData, phone: text.trim()})}
                      />
                    </div>
                    <Input
                      id="signup-phone"
                      type="tel"
                      placeholder="Phone number or speak"
                      value={signupData.phone}
                      onChange={(e) => setSignupData({...signupData, phone: e.target.value})}
                      className="transition-all duration-300 hover:shadow-md focus:shadow-lg"
                    />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="signup-address">Address (Optional)</Label>
                      <VoiceToText 
                        onTranscript={(text) => setSignupData({...signupData, address: text.trim()})}
                      />
                    </div>
                    <Input
                      id="signup-address"
                      placeholder="Enter your address or speak"
                      value={signupData.address}
                      onChange={(e) => setSignupData({...signupData, address: e.target.value})}
                      className="transition-all duration-300 hover:shadow-md focus:shadow-lg"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="signup-dob">Date of Birth (Optional)</Label>
                    <Input
                      id="signup-dob"
                      type="date"
                      value={signupData.dateOfBirth}
                      onChange={(e) => setSignupData({...signupData, dateOfBirth: e.target.value})}
                      className="transition-all duration-300 hover:shadow-md focus:shadow-lg"
                    />
                  </div>
                  <Button 
                    type="submit" 
                    className="w-full transition-all duration-300 hover:scale-105 hover:shadow-lg animate-pulse-glow" 
                    disabled={loading}
                  >
                    {loading ? (
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Creating Account...
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <Brain className="h-4 w-4" />
                        Create AI-Powered Account
                      </div>
                    )}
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