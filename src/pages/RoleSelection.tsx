import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { GraduationCap, Users, Shield, BookOpen, Receipt, Building2 } from "lucide-react";

const RoleSelection = () => {
  const navigate = useNavigate();

  const roles = [
    {
      id: "admin",
      title: "Administrator",
      description: "Full system access with dashboards, admissions, fees, and hostel management",
      icon: Shield,
      color: "admin",
      gradient: "bg-gradient-admin",
      features: ["Dashboards & Analytics", "Admission Management", "Fee Processing", "Hostel Allocation", "Examination Records"]
    },
    {
      id: "staff",
      title: "Staff Member", 
      description: "Data entry, processing, and updates for student records and operations",
      icon: Users,
      color: "staff",
      gradient: "bg-gradient-staff",
      features: ["Student Record Updates", "Fee Receipt Processing", "Hostel Room Allocation", "Exam Result Upload", "Report Generation"]
    },
    {
      id: "student",
      title: "Student",
      description: "View admission status, fees, hostel allocation, library and exam results",
      icon: GraduationCap,
      color: "student", 
      gradient: "bg-gradient-student",
      features: ["Admission Status", "Fee Receipts", "Hostel Information", "Library Records", "Examination Results"]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-primary flex items-center justify-center p-6">
      <div className="max-w-7xl w-full">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-6">
            <BookOpen className="h-12 w-12 text-white" />
            <h1 className="text-4xl font-bold text-white">EduManage Pro</h1>
          </div>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Integrated Student Management System - Choose your role to access the appropriate dashboard
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {roles.map((role) => (
            <Card key={role.id} className="relative overflow-hidden shadow-card hover:shadow-glow transition-all duration-300 hover:scale-105">
              <div className={`absolute inset-0 ${role.gradient} opacity-5`} />
              <CardHeader className="text-center pb-4">
                <div className={`w-16 h-16 mx-auto rounded-full bg-${role.color}/10 flex items-center justify-center mb-4`}>
                  <role.icon className={`h-8 w-8 text-${role.color}`} />
                </div>
                <CardTitle className="text-2xl font-bold">{role.title}</CardTitle>
                <CardDescription className="text-base">
                  {role.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h4 className="font-semibold mb-3 text-muted-foreground">Key Features:</h4>
                  <ul className="space-y-2">
                    {role.features.map((feature, index) => (
                      <li key={index} className="flex items-center gap-2 text-sm">
                        <div className={`w-1.5 h-1.5 rounded-full bg-${role.color}`} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                <Button 
                  className={`w-full bg-${role.color} hover:bg-${role.color}/90 text-${role.color}-foreground`}
                  onClick={() => navigate(`/dashboard/${role.id}`)}
                >
                  Access {role.title} Dashboard
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6 max-w-2xl mx-auto">
            <Building2 className="h-8 w-8 text-white mx-auto mb-4" />
            <p className="text-white/90">
              Secure, cloud-based solution with role-based access control and real-time data synchronization
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoleSelection;