import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle
} from "@/components/ui-setup/dialog.tsx";
import {Button} from "@/components/ui-setup/button.tsx";
import React, {useState} from "react";
import {Textarea} from "@/components/ui-setup/textarea.tsx";
import {useToast} from "@/hooks/use-toast.ts";
import {useNavigate} from "react-router-dom";
import {PlusCircle} from "lucide-react";
import {newTask} from "@/services/mockData.ts";



interface CompletionModalProps {
    isOpen: boolean;
    onClose: () => void;
    schedule_id: number;
}

const AddTask: React.FC<CompletionModalProps> = ({isOpen, onClose, schedule_id}) => {
    const {toast} = useToast();
    const navigate = useNavigate();
    const [task, setTask] = useState({
        description: "",
        schedule_id: schedule_id,
        status: "not_completed",
        reason: ""
    });

    console.log("schedule_id", schedule_id);

    const onConfirm = async () => {
        try {

            await newTask(task)
            toast({
                title: "Task Created",
                description: "You have successfully created this task.",
            });
            navigate('/');
        } catch (error) {
            toast({
                title: "Task Creation Failed",
                description: "Failed to create the task. Try again.",
                variant: "destructive",
            });
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent
                className="sm:max-w-lg bg-careviah-green text-white border-careviah-green shadow-lg rounded-xl">
                <DialogHeader className="text-center p-6">
                    <DialogTitle className="text-2xl font-bold tracking-tight">
                        Create a New Task
                    </DialogTitle>
                    <DialogDescription className="text-gray-400 mt-2">
                        Fill in the details below to add a new task to your schedule.
                    </DialogDescription>
                </DialogHeader>

                <div className="px-6 space-y-4">
                    <Textarea
                        placeholder="Enter task description..."
                        value={task.description}
                        onChange={(e) => setTask({...task, description: e.target.value})}
                        className="bg-gray-800 bg-opacity-30 border-gray-300 focus:ring-2 focus:ring-offset-2 focus:border-0 focus:ring-blue-500 rounded-md p-3 text-base"
                        rows={1}
                    />
                    <Textarea
                        placeholder="Reason"
                        value={task.reason}
                        onChange={(e) => setTask({...task, reason: e.target.value})}
                        className="bg-gray-800 bg-opacity-30 border-gray-300 focus:ring-2 focus:ring-offset-2 focus:border-0 focus:ring-blue-500 rounded-md p-3 text-base"
                        rows={1}
                    />
                </div>

                <DialogFooter className="p-6 mt-4">
                    <Button
                        onClick={onConfirm}
                        variant="default"
                        className="w-full bg-transparent text-white hover:scale-50 border-2 h-12 rounded-full font-semibold text-lg transition-all duration-300 ease-in-out flex items-center justify-center space-x-2 shadow-md hover:shadow-lg transform hover:-translate-y-1"
                    >
                        <PlusCircle size={20}/>
                        <span>Save Task</span>
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};

export default AddTask;
