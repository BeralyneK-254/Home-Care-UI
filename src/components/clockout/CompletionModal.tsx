import React from 'react';
import {Check, Clock, Calendar} from 'lucide-react';
import {Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle} from '../ui-setup/dialog';
import {Button} from '../ui-setup/button';
import {Schedule} from "@/types/schedule.ts";
import ActiveTimeDisplay from "@/components/clockout/ActiveTimeDisplay.tsx";

interface CompletionModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    schedule: Schedule;
}

const CompletionModal: React.FC<CompletionModalProps> = ({
                                                             isOpen,
                                                             onClose,
                                                             onConfirm, schedule
                                                         }) => {
    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-md mx-4 bg-careviah-green text-white border-0">
                <DialogHeader className="text-center">
                    <div
                        className="mx-auto w-20 h-20 bg-orange-500 rounded-full flex items-center justify-center mb-6 relative">
                        <Check className="w-10 h-10 text-white"/>
                        <div className="absolute -top-2 -right-2 w-6 h-6 bg-orange-400 rounded-full opacity-60"></div>
                        <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-orange-400 rounded-full opacity-40"></div>
                    </div>
                    <DialogTitle className="text-xl text-white mb-4">Schedule Completed</DialogTitle>
                    <DialogDescription className="space-y-2 text-white/80">
                        {/*<div className="flex items-center justify-center space-x-2">*/}
                        {/*    <Calendar className="w-4 h-4"/>*/}
                        {/*    <span>Mon, 15 January 2025</span>*/}
                        {/*</div>*/}
                        {/*<div className="flex items-center justify-center space-x-2">*/}
                        {/*    <Clock className="w-4 h-4"/>*/}
                        {/*    <span>10:30 - 11:30 SGT</span>*/}
                        {/*    <span className="text-sm">(1 hour)</span>*/}
                        {/*</div>*/}
                        <ActiveTimeDisplay shift_time={schedule.shift_time}/>
                    </DialogDescription>
                </DialogHeader>
                <DialogFooter className="mt-6">
                    <Button
                        onClick={onConfirm}
                        variant="outline"
                        className="w-full bg-transparent border-white text-white hover:bg-white hover:text-careviah-green h-12 rounded-full font-medium"
                    >
                        Go to Home
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};

export default CompletionModal;
