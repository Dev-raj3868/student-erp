import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { PasswordInput } from '@/components/PasswordInput';
import { BookOpen, Shield, Users, GraduationCap, Mail, Key, Crown } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const Auth = () => {
  const navigate = useNavigate();
  const { signIn, signUp } = useAuth();
  const { toast } = useToast();
  
  const [loading, setLoading] = useState(false);
  const [selectedRole, setSelectedRole] = useState<'admin' | 'staff' | 'student'>('student');
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [rememberMe, setRememberMe] = useState(false);
  const [isSignupView, setIsSignupView] = useState(false);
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
    <div className="min-h-screen flex">
      {/* Left Side - Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-background">
        <div className="w-full max-w-md space-y-6">
          {/* Logo */}
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-gradient-to-br from-primary/20 to-primary/10 rounded-lg flex items-center justify-center">
              <Crown className="h-6 w-6 text-primary" />
            </div>
          </div>

          {/* Role Selection */}
          <div className="space-y-3">
            <Label className="text-sm font-medium text-muted-foreground">Select Your Role</Label>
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
          </div>

          {!isSignupView ? (
            // Login Form
            <Card className="border-0 shadow-none p-0">
              <CardContent className="p-0 space-y-6">
                <div className="space-y-2">
                  <h2 className="text-2xl font-semibold text-foreground">Login please</h2>
                </div>

                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="space-y-2">
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        type="email"
                        placeholder="Input your user ID or email"
                        value={loginData.email}
                        onChange={(e) => setLoginData({...loginData, email: e.target.value})}
                        className="pl-10"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="relative">
                      <Key className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <PasswordInput
                        placeholder="Input your password"
                        value={loginData.password}
                        onChange={(e) => setLoginData({...loginData, password: e.target.value})}
                        className="pl-10"
                        required
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Checkbox 
                        id="remember" 
                        checked={rememberMe}
                        onCheckedChange={(checked) => setRememberMe(checked as boolean)}
                      />
                      <Label htmlFor="remember" className="text-sm text-muted-foreground">
                        Remember me
                      </Label>
                    </div>
                    <Button variant="link" className="text-sm p-0 h-auto">
                      Forgot Password?
                    </Button>
                  </div>

                  <Button type="submit" className="w-full" disabled={loading}>
                    {loading ? 'Logging in...' : 'LOG IN'}
                  </Button>
                </form>
              </CardContent>
            </Card>
          ) : (
            // Signup Form
            <Card className="border-0 shadow-none p-0">
              <CardContent className="p-0 space-y-6">
                <div className="space-y-2">
                  <h2 className="text-2xl font-semibold text-foreground">Create Account</h2>
                </div>

                <form onSubmit={handleSignup} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Input
                        placeholder="First name"
                        value={signupData.firstName}
                        onChange={(e) => setSignupData({...signupData, firstName: e.target.value})}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Input
                        placeholder="Last name"
                        value={signupData.lastName}
                        onChange={(e) => setSignupData({...signupData, lastName: e.target.value})}
                        required
                      />
                    </div>
                  </div>

                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      type="email"
                      placeholder="Enter your email"
                      value={signupData.email}
                      onChange={(e) => setSignupData({...signupData, email: e.target.value})}
                      className="pl-10"
                      required
                    />
                  </div>

                  <div className="relative">
                    <Key className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <PasswordInput
                      placeholder="Create a password"
                      value={signupData.password}
                      onChange={(e) => setSignupData({...signupData, password: e.target.value})}
                      className="pl-10"
                      required
                    />
                  </div>

                  <Input
                    type="tel"
                    placeholder="Phone number (optional)"
                    value={signupData.phone}
                    onChange={(e) => setSignupData({...signupData, phone: e.target.value})}
                  />

                  <Button type="submit" className="w-full" disabled={loading}>
                    {loading ? 'Creating Account...' : 'CREATE ACCOUNT'}
                  </Button>
                </form>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Right Side - Welcome */}
      <div className="flex-1 bg-gradient-to-br from-blue-600 via-blue-500 to-blue-700 flex items-center justify-center p-8 text-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-20 w-32 h-32 bg-white/20 rounded-full blur-xl"></div>
          <div className="absolute bottom-32 right-20 w-24 h-24 bg-white/15 rounded-full blur-lg"></div>
          <div className="absolute top-1/2 left-1/3 w-20 h-20 bg-white/10 rounded-full blur-md"></div>
        </div>
        
        <div className="relative z-10 text-center space-y-6 max-w-md">
          <div className="space-y-4">
            <BookOpen className="h-16 w-16 mx-auto text-white/90" />
            <h1 className="text-4xl font-bold">WELCOME!</h1>
            <p className="text-xl text-white/90">
              Enter your details and start journey with us
            </p>
          </div>
          
          <div className="space-y-4">
            <Button 
              variant="outline" 
              size="lg"
              onClick={() => setIsSignupView(!isSignupView)}
              className="bg-transparent border-white text-white hover:bg-white hover:text-blue-600 transition-all duration-300"
            >
              {isSignupView ? 'BACK TO LOGIN' : 'SIGNUP'}
            </Button>
            
            <p className="text-sm text-white/70">
              {isSignupView ? 'Already have an account?' : "Don't have an account?"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;