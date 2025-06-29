
import React from 'react';
import { MapPin } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui-setup/card';

const LocationDisplay: React.FC = () => {
  return (
    <Card className="mb-4 sm:mb-6">
      <CardHeader className="pb-3 sm:pb-4">
        <CardTitle className="text-base sm:text-lg">Clock-In Location</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-start space-x-3 sm:space-x-4">
          <div className="w-20 h-16 sm:w-24 sm:h-20 bg-gray-200 rounded-lg flex items-center justify-center flex-shrink-0">
            <MapPin className="w-6 h-6 sm:w-8 sm:h-8 text-gray-400" />
          </div>
          <div className="flex-1">
            <p className="text-sm sm:text-base text-gray-900 font-medium">4333 Willison Street,</p>
            <p className="text-sm sm:text-base text-gray-900">Minneapolis, MN, 55415</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default LocationDisplay;
