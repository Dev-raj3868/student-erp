import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Building2, Search, Filter, Bed, UserPlus, MapPin } from "lucide-react";
import { Input } from "@/components/ui/input";

const Hostel = () => {
  const allocationRequests = [
    { id: 1, student: "Alice Johnson", rollNo: "CS2021001", preference: "Block C - Girls", roomType: "Single", dateRequested: "2024-01-15", status: "pending" },
    { id: 2, student: "Bob Smith", rollNo: "ME2022015", preference: "Block A - Boys", roomType: "Shared", dateRequested: "2024-01-14", status: "approved" },
    { id: 3, student: "Carol Davis", rollNo: "EE2020008", preference: "Block D - Girls", roomType: "Single", dateRequested: "2024-01-13", status: "pending" },
    { id: 4, student: "David Wilson", rollNo: "CE2023022", preference: "Block B - Boys", roomType: "Shared", dateRequested: "2024-01-12", status: "rejected" },
  ];

  const availableRooms = [
    { id: 1, block: "Block A - Boys", room: "A-201", type: "Single", floor: "2nd Floor", status: "available" },
    { id: 2, block: "Block A - Boys", room: "A-205", type: "Shared", floor: "2nd Floor", status: "available" },
    { id: 3, block: "Block C - Girls", room: "C-301", type: "Single", floor: "3rd Floor", status: "available" },
    { id: 4, block: "Block D - Girls", room: "D-102", type: "Shared", floor: "1st Floor", status: "maintenance" },
  ];

  const getStatusBadge = (status: string) => {
    const variants = {
      pending: "secondary",
      approved: "default",
      rejected: "destructive",
      available: "default",
      maintenance: "outline"
    } as const;
    
    return <Badge variant={variants[status as keyof typeof variants]}>{status}</Badge>;
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Hostel Allocation</h1>
          <p className="text-muted-foreground mt-2">Manage room assignments and allocations</p>
        </div>
        <Button>
          <UserPlus className="mr-2 h-4 w-4" />
          Allocate Room
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Pending Requests</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">18</div>
            <p className="text-xs text-muted-foreground">Awaiting allocation</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Available Rooms</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">42</div>
            <p className="text-xs text-muted-foreground">Ready for allocation</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Allocated Today</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8</div>
            <p className="text-xs text-muted-foreground">New allocations</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Occupancy Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">87%</div>
            <p className="text-xs text-muted-foreground">Current occupancy</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>Allocation Requests</CardTitle>
              <CardDescription>Student room allocation requests</CardDescription>
            </div>
            <div className="flex gap-2">
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search requests..." className="pl-8 w-64" />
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
            {allocationRequests.map((request) => (
              <div key={request.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex-1 grid grid-cols-5 gap-4">
                  <div>
                    <h3 className="font-medium">{request.student}</h3>
                    <p className="text-sm text-muted-foreground">{request.rollNo}</p>
                  </div>
                  <div>
                    <p className="font-medium">{request.preference}</p>
                    <p className="text-sm text-muted-foreground">{request.roomType} Room</p>
                  </div>
                  <div>
                    <p className="font-medium">{request.dateRequested}</p>
                    <p className="text-sm text-muted-foreground">Request Date</p>
                  </div>
                  <div>
                    {getStatusBadge(request.status)}
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">View</Button>
                    <Button size="sm">Allocate</Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>Available Rooms</CardTitle>
              <CardDescription>Rooms ready for allocation</CardDescription>
            </div>
            <div className="flex gap-2">
              <div className="relative">
                <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search rooms..." className="pl-8 w-64" />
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
            {availableRooms.map((room) => (
              <div key={room.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex-1 grid grid-cols-4 gap-4">
                  <div className="flex items-center gap-2">
                    <Building2 className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="font-medium">{room.block}</p>
                      <p className="text-sm text-muted-foreground">Block</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Bed className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="font-medium">{room.room}</p>
                      <p className="text-sm text-muted-foreground">{room.floor}</p>
                    </div>
                  </div>
                  <div>
                    <p className="font-medium">{room.type}</p>
                    <p className="text-sm text-muted-foreground">Room Type</p>
                  </div>
                  <div>
                    {getStatusBadge(room.status)}
                  </div>
                </div>
                <div className="flex gap-2 ml-4">
                  <Button variant="outline" size="sm">
                    <MapPin className="mr-1 h-3 w-3" />
                    View
                  </Button>
                  <Button size="sm">Assign</Button>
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