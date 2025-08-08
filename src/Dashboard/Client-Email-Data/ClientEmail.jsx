import { Mail, Plus, Trash2 } from "lucide-react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { Badge } from "../../components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../components/ui/table";
import { toast } from "sonner";
import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "../../components/ui/dialog";
import { Button } from "../../components/ui/button";
import { Label } from "../../components/ui/label";
import { Input } from "../../components/ui/input";

import axiosInstance from "../../AxiosApi/axiosInstance";

const ClientEmail = () => {
  const [emails, setEmails] = useState([]);
// download PDF 
  const handleDownloadPdf = () => {
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text("Registered Email List", 14, 20);

    const tableColumn = ["#", "Email", "Date Created"];
    const tableRows = emails.map((email, index) => [
      index + 1,
      email.email,
      email.createdAt ? formatDate(email.createdAt) : "N/A",
    ]);

    autoTable(doc, {
      head: [tableColumn],
      body: tableRows,
      startY: 30,
    });

    doc.save("email-list.pdf");
  };

  //! load all email from backend
  useEffect(() => {
    const fetchEmails = async () => {
      try {
        const res = await axiosInstance.get("/api/read-email");
        setEmails(res.data);
      } catch (error) {
        console.error("Failed to fetch emails:", error);
      }
    };
    fetchEmails();
  }, []);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const [newEmail, setNewEmail] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleAddEmail = async () => {
    try {
      //! get all email list from server side
      const res = await axiosInstance.get("/api/read-email");
      setEmails(res.data);
    } catch (error) {
      console.error("Error fetching emails:", error);
      toast.error("Failed to load emails!");
    }
  };

  const handleDeleteEmail = async (emailId) => {
    try {
      await axiosInstance.delete(`/api/delete-email/${emailId}`);
      setEmails(emails.filter((email) => email._id !== emailId)); //!clear or update local state
      toast.success("Email deleted successfully!");
    } catch (error) {
      console.error("Delete failed:", error);
      toast.error("Failed to delete email.");
    }
  };

  return (
    <div className="container mx-auto p-4 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Email List</h2>
          <p className="text-muted-foreground">
            Manage and view all registered email addresses
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Badge
            variant="secondary"
            className="flex items-center gap-2 bg-primary text-white"
          >
            <Mail className="h-3 w-3 " />
            {emails.length} emails
          </Badge>
          <Button
            onClick={handleDownloadPdf}
            variant="outline"
            className="gap-2 bg-primary  cursor-pointer  hover:bg-black"
          >
            <span className="text-white">Download PDF</span>
          </Button>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              {/* <Button className="flex items-center gap-2">
                <Plus className="h-4 w-4" />
                Add Email
              </Button> */}
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Add New Email</DialogTitle>
                <DialogDescription>
                  Enter a new email address to add to the list.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="email" className="text-right">
                    Email
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="example@email.com"
                    value={newEmail}
                    onChange={(e) => setNewEmail(e.target.value)}
                    className="col-span-3"
                    onKeyDown={(e) => e.key === "Enter" && handleAddEmail()}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsDialogOpen(false)}
                >
                  Cancel
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Mail className="h-5 w-5" />
            Registered Emails
          </CardTitle>
          <CardDescription>
            A comprehensive list of all email addresses in the system
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="hover:bg-transparent">
                  <TableHead className="w-16 text-center font-semibold">
                    #
                  </TableHead>
                  <TableHead className="font-semibold">Email Address</TableHead>
                  <TableHead className="font-semibold min-w-[150px]">
                    Date Created
                  </TableHead>
                  <TableHead className="w-20 text-center font-semibold">
                    Actions
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {emails.map((emailObj, index) => (
                  <TableRow
                    key={emailObj._id}
                    className="hover:bg-muted/50 transition-colors duration-200"
                  >
                    <TableCell className="text-center font-medium text-muted-foreground">
                      {index + 1}
                    </TableCell>
                    <TableCell className="font-mono text-sm">
                      <div className="flex items-center gap-2">
                        <Mail className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                        <span className="break-all">{emailObj.email}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {/* {formatDate(emailObj.created_at)} */}
                      {emailObj.createdAt
                        ? formatDate(emailObj.createdAt)
                        : "N/A"}
                    </TableCell>
                    <TableCell className="text-center">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteEmail(emailObj._id)}
                        className="h-8 w-8 p-0 text-destructive hover:text-destructive hover:bg-destructive/10"
                      >
                        <Trash2 className="h-4 w-4" />
                        <span className="sr-only">Delete {emailObj.email}</span>
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Mobile-friendly summary card */}
      <div className="md:hidden">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Quick Stats</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4 text-center">
              <div>
                <div className="text-2xl  font-bold">{emails.length}</div>
                <div className="text-sm text-muted-foreground">
                  Total Emails
                </div>
              </div>
              <div>
                <div className="text-2xl font-bold">
                  {
                    new Set(
                      emails.map((emailObj) => emailObj.email.split("@")[1])
                    ).size
                  }
                </div>
                <div className="text-sm text-muted-foreground">
                  Unique Domains
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ClientEmail;
