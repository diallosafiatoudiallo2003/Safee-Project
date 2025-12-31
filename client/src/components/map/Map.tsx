'use client';
import 'leaflet/dist/leaflet.css';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { useEffect } from 'react';

// Fix Leaflet Default Icon issue in Next.js
// @ts-ignore
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface Resource {
    _id: string;
    name: string;
    type: string;
    description: string;
    phone: string;
    address: string;
    coordinates: { lat: number; lng: number };
}

interface MapProps {
    resources: Resource[];
}

export default function Map({ resources }: MapProps) {
    const defaultCenter = { lat: 11.316, lng: -12.283 }; // Labé, Guinée

    return (
        <MapContainer center={[defaultCenter.lat, defaultCenter.lng]} zoom={14} scrollWheelZoom={true} className="h-full w-full">
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {resources.map(resource => (
                <Marker key={resource._id} position={[resource.coordinates.lat, resource.coordinates.lng]}>
                    <Popup>
                        <div className="p-1">
                            <h3 className="font-bold text-teal-700">{resource.name}</h3>
                            <p className="text-xs text-slate-600 font-bold uppercase">{resource.type}</p>
                            <p className="text-sm my-1">{resource.description}</p>
                            <p className="text-sm font-bold flex items-center gap-1">
                                📞 <a href={`tel:${resource.phone}`} className="hover:underline">{resource.phone}</a>
                            </p>
                            <a
                                href={`https://www.google.com/maps/dir/?api=1&destination=${resource.coordinates.lat},${resource.coordinates.lng}`}
                                target="_blank"
                                className="block mt-2 text-xs text-center bg-teal-600 text-white py-1 rounded hover:bg-teal-700 transition"
                            >
                                Itinéraire
                            </a>
                        </div>
                    </Popup>
                </Marker>
            ))}
        </MapContainer>
    );
}
