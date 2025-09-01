import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Building2, Search, Filter, Bed, Users2, MapPin } from "lucide-react";
import { Input } from "@/components/ui/input";

const Hostel = () => {
  const hostels = [
    { id: 1, name: "Block A - Boys", capacity: 200, occupied: 185, available: 15, type: "boys" },
    { id: 2, name: "Block B - Boys", capacity: 200, occupied: 192, available: 8, type: "boys" },
    { id: 3, name: "Block C - Girls", capacity: 150, occupied: 143, available: 7, type: "girls" },
    { id: 4, name: "Block D - Girls", capacity: 150, occupied: 138, available: 12, type: "girls" },
  ];

  const allocations = [
    { id: 1, student: "Alice Johnson", rollNo: "CS2021001", hostel: "Block C - Girls", room: "C-301", status: "active" },
    { id: 2, student: "Bob Smith", rollNo: "ME2022015", hostel: "Block A - Boys", room: "A-205", status: "active" },
    { id: 3, student: "Carol Davis", rollNo: "EE2020008", hostel: "Block D - Girls", room: "D-102", status: "checkout" },
    { id: 4, student: "David Wilson", rollNo: "CE2023022", hostel: "Block B - Boys", room: "B-401", status: "pending" },
  ];

  const getOccupancyColor = (percentage: number) => {
    if (percentage >= 90) return "text-destructive";
    if (percentage >= 80) return "text-yellow-600";
    return "text-green-600";
  };

  const getStatusBadge = (status: string) => {
    const variants = {
      active: "default",
      pending: "secondary",
      checkout: "outline"
    } as const;
    
    return <Badge variant={variants[status as keyof typeof variants]}>{status}</Badge>;
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Hostel Management</h1>
          <p className="text-muted-foreground mt-2">Manage hostel allocations and occupancy</p>
        </div>
        <Button>
          <Building2 className="mr-2 h-4 w-4" />
          New Allocation
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {hostels.map((hostel) => {
          const occupancyRate = (hostel.occupied / hostel.capacity) * 100;
          return (
            <Card key={hostel.id}>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Building2 className="h-5 w-5" />
                  {hostel.name}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Occupied:</span>
                  <span className="font-medium">{hostel.occupied}/{hostel.capacity}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Available:</span>
                  <span className="font-medium text-green-600">{hostel.available}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Occupancy:</span>
                  <span className={`font-medium ${getOccupancyColor(occupancyRate)}`}>
                    {occupancyRate.toFixed(1)}%
                  </span>
                </div>
                <div className="w-full bg-muted rounded-full h-2 mt-2">
                  <div 
                    className="bg-primary h-2 rounded-full transition-all"
                    style={{ width: `${occupancyRate}%` }}
                  />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>Room Allocations</CardTitle>
              <CardDescription>Current hostel room assignments</CardDescription>
            </div>
            <div className="flex gap-2">
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search allocations..." className="pl-8 w-64" />
              </div>
              <Button variant="outline" size="sm">
                <Filter className="mr-2 h-4 w-4" />
                Filter
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {allocations.map((allocation) => (
              <div key={allocation.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex-1 grid grid-cols-4 gap-4">
                  <div>
                    <h3 className="font-medium">{allocation.student}</h3>
                    <p className="text-sm text-muted-foreground">{allocation.rollNo}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Building2 className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="font-medium">{allocation.hostel}</p>
                      <p className="text-sm text-muted-foreground">Hostel Block</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Bed className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="font-medium">{allocation.room}</p>
                      <p className="text-sm text-muted-foreground">Room Number</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {getStatusBadge(allocation.status)}
                  </div>
                </div>
                <div className="flex gap-2 ml-4">
                  <Button variant="outline" size="sm">
                    <MapPin className="mr-1 h-3 w-3" />
                    View
                  </Button>
                  <Button size="sm">Edit</Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Hostel;