import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Search, Calendar, Clock, RefreshCw } from "lucide-react";
import { Input } from "@/components/ui/input";

const Library = () => {
  const libraryStats = {
    totalBooks: 5,
    currentlyIssued: 3,
    overdue: 1,
    availableSlots: 2
  };

  const issuedBooks = [
    {
      id: 1,
      title: "Data Structures and Algorithms",
      author: "Robert Sedgewick",
      isbn: "978-0321573513",
      issueDate: "2024-01-10",
      dueDate: "2024-02-10",
      status: "issued",
      renewals: 0
    },
    {
      id: 2,
      title: "Computer Networks",
      author: "Andrew S. Tanenbaum",
      isbn: "978-0132126953",
      issueDate: "2024-01-05",
      dueDate: "2024-02-05",
      status: "overdue",
      renewals: 1
    },
    {
      id: 3,
      title: "Operating System Concepts",
      author: "Abraham Silberschatz",
      isbn: "978-1118063330",
      issueDate: "2024-01-15",
      dueDate: "2024-02-15",
      status: "issued",
      renewals: 0
    }
  ];

  const bookHistory = [
    {
      id: 1,
      title: "Database System Concepts",
      author: "Henry F. Korth",
      returnDate: "2024-01-08",
      status: "returned"
    },
    {
      id: 2,
      title: "Software Engineering",
      author: "Ian Sommerville",
      returnDate: "2023-12-20",
      status: "returned"
    }
  ];

  const getStatusBadge = (status: string) => {
    const variants = {
      issued: "default",
      overdue: "destructive",
      returned: "secondary"
    } as const;
    
    return <Badge variant={variants[status as keyof typeof variants]}>{status}</Badge>;
  };

  const getDaysRemaining = (dueDate: string) => {
    const due = new Date(dueDate);
    const today = new Date();
    const diffTime = due.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) {
      return `${Math.abs(diffDays)} days overdue`;
    } else if (diffDays === 0) {
      return "Due today";
    } else {
      return `${diffDays} days remaining`;
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Library Records</h1>
          <p className="text-muted-foreground mt-2">Track your borrowed books and library usage</p>
        </div>
        <div className="relative">
          <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search library catalog..." className="pl-8 w-64" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Books Issued</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{libraryStats.currentlyIssued}</div>
            <p className="text-xs text-muted-foreground">Out of {libraryStats.totalBooks} limit</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Available Slots</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{libraryStats.availableSlots}</div>
            <p className="text-xs text-muted-foreground">Can issue more books</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Overdue Books</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{libraryStats.overdue}</div>
            <p className="text-xs text-muted-foreground">Return immediately</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Fine Due</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹50</div>
            <p className="text-xs text-muted-foreground">Outstanding fine</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Currently Issued Books</CardTitle>
          <CardDescription>Books you have borrowed from the library</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {issuedBooks.map((book) => (
              <div key={book.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex-1 grid grid-cols-4 gap-4">
                  <div className="flex items-center gap-3">
                    <BookOpen className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <h3 className="font-medium">{book.title}</h3>
                      <p className="text-sm text-muted-foreground">{book.author}</p>
                      <p className="text-xs text-muted-foreground">ISBN: {book.isbn}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="font-medium">{book.issueDate}</p>
                      <p className="text-sm text-muted-foreground">Issue Date</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="font-medium">{book.dueDate}</p>
                      <p className="text-sm text-muted-foreground">{getDaysRemaining(book.dueDate)}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    {getStatusBadge(book.status)}
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <RefreshCw className="mr-1 h-3 w-3" />
                        Renew
                      </Button>
                      <Button size="sm">Return</Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Reading History</CardTitle>
          <CardDescription>Previously borrowed and returned books</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {bookHistory.map((book) => (
              <div key={book.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center gap-3">
                  <BookOpen className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <h3 className="font-medium">{book.title}</h3>
                    <p className="text-sm text-muted-foreground">{book.author}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium">{book.returnDate}</p>
                  <p className="text-sm text-muted-foreground">Returned</p>
                  {getStatusBadge(book.status)}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {libraryStats.overdue > 0 && (
        <Card className="border-red-200 bg-red-50">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <Clock className="h-8 w-8 text-red-600" />
              <div>
                <h3 className="text-lg font-semibold text-red-900">Overdue Books</h3>
                <p className="text-red-700">
                  You have {libraryStats.overdue} overdue book(s). Please return them immediately 
                  to avoid additional fines. Current fine: ₹50
                </p>
              </div>
              <Button className="ml-auto" variant="destructive">
                Pay Fine
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default Library;