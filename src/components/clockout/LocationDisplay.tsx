import React from 'react';
import {MapContainer, TileLayer, Marker, Popup} from 'react-leaflet';
import {MapPin} from 'lucide-react';
import {Card, CardContent, CardHeader, CardTitle} from '../ui-setup/card';
import 'leaflet/dist/leaflet.css';

// Fix for default markers in react-leaflet
import L from 'leaflet';
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

const DefaultIcon = L.divIcon({
    html: `<div style="background-color: #ef4444; width: 25px; height: 25px; border-radius: 50% 50% 50% 0; transform: rotate(-45deg); border: 2px solid #fff;"></div>`,
    iconSize: [25, 25],
    iconAnchor: [12, 24],
});

L.Marker.prototype.options.icon = DefaultIcon;

interface LocationDisplayProps {
    latitude?: number;
    longitude?: number;
    address?: string;
    showMap?: boolean;
}

const LocationDisplay: React.FC<LocationDisplayProps> = ({
                                                             latitude, // Default to Nairobi
                                                             longitude,
                                                             address,
                                                             showMap = true
                                                         }) => {
    return (
        <Card className="mb-4 sm:mb-6">
            <CardHeader className="pb-3 sm:pb-4">
                <CardTitle className="text-base sm:text-lg">Clock-In Location</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {/* Address Display */}
                    <div className="flex items-start space-x-3 sm:space-x-4">
                        <div
                            className="w-20 h-16 sm:w-24 sm:h-20 bg-gray-200 rounded-lg flex items-center justify-center flex-shrink-0">
                            <MapPin className="w-6 h-6 sm:w-8 sm:h-8 text-gray-400"/>
                        </div>
                        {/*<div className="flex-1">*/}
                        {/*    <p className="text-sm sm:text-base text-gray-900 font-medium">*/}
                        {/*        {address.split(',')[0]},*/}
                        {/*    </p>*/}
                        {/*    <p className="text-sm sm:text-base text-gray-900">*/}
                        {/*        {address.split(',').slice(1).join(',').trim()}*/}
                        {/*    </p>*/}
                        {/*    <p className="text-xs text-gray-500 mt-1">*/}
                        {/*        Coordinates: {latitude.toFixed(6)}, {longitude.toFixed(6)}*/}
                        {/*    </p>*/}
                        {/*</div>*/}
                    </div>

                    {/* Map Display */}
                    {showMap && (
                        <div className="w-full h-48 sm:h-64 rounded-lg overflow-hidden border border-gray-200">
                            <MapContainer
                                center={[latitude, longitude]}
                                zoom={15}
                                scrollWheelZoom={false}
                                className="leaflet-container-custom"
                                style={{height: '100%', width: '100%'}}
                            >
                                <TileLayer
                                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                                />
                                <Marker position={[latitude, longitude]}>
                                    <Popup>
                                        <div className="text-sm">
                                            <strong>Clock-In Location</strong><br/>
                                            {address}<br/>
                                            <small className="text-gray-500">
                                                Lat: {latitude.toFixed(6)}, Lng: {longitude.toFixed(6)}
                                            </small>
                                        </div>
                                    </Popup>
                                </Marker>
                            </MapContainer>
                        </div>
                    )}
                </div>
            </CardContent>
        </Card>
    );
};

export default LocationDisplay;
