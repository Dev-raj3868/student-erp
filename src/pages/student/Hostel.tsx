import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Building2, Bed, MapPin, Phone, Mail, Wifi } from "lucide-react";

const Hostel = () => {
  const hostelInfo = {
    allocated: true,
    block: "Block C - Girls",
    room: "C-301",
    floor: "3rd Floor",
    roomType: "Single",
    allocationDate: "2024-01-20",
    checkInDate: "2024-02-01",
    status: "active"
  };

  const roomDetails = {
    facilities: ["Single Bed", "Study Table", "Chair", "Wardrobe", "Ceiling Fan", "Window", "Attached Washroom"],
    blockFacilities: ["Wi-Fi", "Common Room", "Laundry", "Mess", "Security", "Warden", "Medical Room"]
  };

  const roommates = [
    // Since it's a single room, no roommates
  ];

  const hostelStaff = [
    { name: "Mrs. Sarah Johnson", role: "Warden", phone: "+91 9876543210", email: "warden.c@college.edu" },
    { name: "Mr. David Wilson", role: "Security Guard", phone: "+91 9876543211", email: "security@college.edu" },
    { name: "Ms. Lisa Chen", role: "Mess Manager", phone: "+91 9876543212", email: "mess@college.edu" }
  ];

  const getStatusBadge = (status: string) => {
    const variants = {
      active: "default",
      pending: "secondary",
      expired: "destructive"
    } as const;
    
    return <Badge variant={variants[status as keyof typeof variants]}>{status}</Badge>;
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Hostel Information</h1>
          <p className="text-muted-foreground mt-2">Your accommodation details and facilities</p>
        </div>
        <Button variant="outline">
          <MapPin className="mr-2 h-4 w-4" />
          View Location
        </Button>
      </div>

      {hostelInfo.allocated ? (
        <>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="h-5 w-5" />
                Room Allocation Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div>
                  <p className="text-sm text-muted-foreground">Hostel Block</p>
                  <p className="font-medium text-lg">{hostelInfo.block}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Room Number</p>
                  <p className="font-medium text-lg">{hostelInfo.room}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Floor</p>
                  <p className="font-medium text-lg">{hostelInfo.floor}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Room Type</p>
                  <p className="font-medium text-lg">{hostelInfo.roomType}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Allocation Date</p>
                  <p className="font-medium">{hostelInfo.allocationDate}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Check-in Date</p>
                  <p className="font-medium">{hostelInfo.checkInDate}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Status</p>
                  {getStatusBadge(hostelInfo.status)}
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bed className="h-5 w-5" />
                  Room Facilities
                </CardTitle>
                <CardDescription>Amenities available in your room</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3">
                  {roomDetails.facilities.map((facility, index) => (
                    <div key={index} className="flex items-center gap-2 p-2 rounded-lg bg-muted/50">
                      <div className="w-2 h-2 bg-primary rounded-full" />
                      <span className="text-sm font-medium">{facility}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Wifi className="h-5 w-5" />
                  Block Facilities
                </CardTitle>
                <CardDescription>Common facilities in your hostel block</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3">
                  {roomDetails.blockFacilities.map((facility, index) => (
                    <div key={index} className="flex items-center gap-2 p-2 rounded-lg bg-muted/50">
                      <div className="w-2 h-2 bg-secondary rounded-full" />
                      <span className="text-sm font-medium">{facility}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Hostel Staff Contacts</CardTitle>
              <CardDescription>Important contact information for hostel staff</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {hostelStaff.map((staff, index) => (
                  <div key={index} className="p-4 border rounded-lg">
                    <h3 className="font-medium text-lg">{staff.name}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{staff.role}</p>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Phone className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">{staff.phone}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Mail className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm">{staff.email}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-green-200 bg-green-50">
            <CardContent className="pt-6">
              <div className="flex items-center gap-3">
                <Building2 className="h-8 w-8 text-green-600" />
                <div>
                  <h3 className="text-lg font-semibold text-green-900">Room Allocated Successfully</h3>
                  <p className="text-green-700">
                    Your accommodation is confirmed for {hostelInfo.block} - Room {hostelInfo.room}. 
                    Check-in begins on {hostelInfo.checkInDate}.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </>
      ) : (
        <Card className="border-orange-200 bg-orange-50">
          <CardContent className="pt-6 text-center">
            <Building2 className="h-16 w-16 text-orange-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-orange-900 mb-2">No Room Allocated</h3>
            <p className="text-orange-700 mb-6">
              You have not been allocated a hostel room yet. Please contact the administration 
              or check back later for updates.
            </p>
            <Button>Apply for Hostel</Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default Hostel;