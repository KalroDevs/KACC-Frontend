import { useState } from 'react';

const scientistsData = [
    { name: "Dr. Jane Atieno", phone: "+254 722 123456", station: "KALRO Kibos", specialty: "Maize pathology" },
    { name: "Prof. James Mwangi", phone: "+254 733 987654", station: "KALRO Njoro", specialty: "Crop breeding" },
    { name: "Dr. Sarah Kipchoge", phone: "+254 711 445566", station: "KALRO Kitale", specialty: "Soil fertility" },
    { name: "Dr. Peter Omondi", phone: "+254 700 112233", station: "KALRO Kakamega", specialty: "Livestock diseases" },
    { name: "Dr. Grace Wanjiru", phone: "+254 722 998877", station: "KALRO Thika", specialty: "Horticulture" },
    { name: "Dr. Evans Muthama", phone: "+254 755 443322", station: "KALRO Embu", specialty: "Irrigation & water" },
    { name: "Dr. Lucy Nderitu", phone: "+254 788 665544", station: "KALRO Katumani", specialty: "Dryland farming" },
    { name: "Dr. Charles Otieno", phone: "+254 721 334455", station: "KALRO Muguga", specialty: "Veterinary vaccines" },
    { name: "Dr. Rose Musyoka", phone: "+254 733 221188", station: "KALRO Kabete", specialty: "Agribusiness" },
    { name: "Dr. Simon Kipruto", phone: "+254 712 778899", station: "KALRO Eldoret", specialty: "Dairy science" }
];

const ScientistTable = ({ onSelectScientist }) => {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredScientists = scientistsData.filter(scientist =>
        scientist.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        scientist.station.toLowerCase().includes(searchTerm.toLowerCase()) ||
        scientist.specialty.toLowerCase().includes(searchTerm.toLowerCase()) ||
        scientist.phone.includes(searchTerm)
    );

    const handleSelect = (scientist) => {
        onSelectScientist(scientist);
    };

    return (
        <div className="scientist-search-container">
            <input
                type="text"
                className="search-box"
                placeholder="🔍 Search scientist by name, station, or specialty..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
            <table className="scientist-table">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Telephone</th>
                        <th>Station</th>
                        <th>Specialty</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredScientists.map((scientist, index) => (
                        <tr key={index} onClick={() => handleSelect(scientist)}>
                            <td>{scientist.name}</td>
                            <td>{scientist.phone}</td>
                            <td>{scientist.station}</td>
                            <td>{scientist.specialty}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ScientistTable;