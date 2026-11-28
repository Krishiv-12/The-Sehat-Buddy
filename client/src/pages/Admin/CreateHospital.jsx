import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { adminService } from '../../services/adminService';
import { ArrowLeft, Loader2 } from 'lucide-react';
import SpecialityMultiSelect from '../../components/common/SpecialityMultiSelect';

export default function CreateHospital() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    logo: '',
    coverImage: '',
    description: '',
    phone: '',
    email: '',
    website: '',
    address: '',
    locality: '',
    city: '',
    state: '',
    pincode: '',
    hospitalType: 'GENERAL_HOSPITAL',
    establishedYear: new Date().getFullYear(),
    numberOfBeds: 0,
    specialities: [],
    facilities: [''],
    emergencyAvailable: false,
    is24x7: false,
    isActive: true,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const payload = {
        name: formData.name.trim(),
        hospitalType: formData.hospitalType,
        address: formData.address.trim(),
        locality: formData.locality.trim(),
        city: formData.city.trim(),
        state: formData.state.trim(),
        pincode: formData.pincode.trim(),
        emergencyAvailable: !!formData.emergencyAvailable,
        is24x7: !!formData.is24x7,
        isActive: formData.isActive !== false,
      };

      if (formData.logo?.trim()) payload.logo = formData.logo.trim();
      if (formData.coverImage?.trim()) payload.coverImage = formData.coverImage.trim();
      if (formData.description?.trim()) payload.description = formData.description.trim();
      if (formData.phone?.trim()) payload.phone = formData.phone.trim();
      if (formData.email?.trim()) payload.email = formData.email.trim();
      if (formData.website?.trim()) payload.website = formData.website.trim();
      if (formData.establishedYear && Number(formData.establishedYear) >= 1800) {
        payload.establishedYear = Number(formData.establishedYear);
      }
      if (formData.numberOfBeds !== '' && !isNaN(formData.numberOfBeds) && Number(formData.numberOfBeds) >= 0) {
        payload.numberOfBeds = Number(formData.numberOfBeds);
      }
      if (formData.specialities && formData.specialities.length > 0) {
        payload.specialities = formData.specialities;
      }
      const validFacilities = formData.facilities.filter(f => f.trim());
      if (validFacilities.length > 0) {
        payload.facilities = validFacilities;
      }

      await adminService.createHospital(payload);
      navigate('/admin/hospitals');
    } catch (err) {
      const errData = err.response?.data;
      if (errData?.errors && Array.isArray(errData.errors) && errData.errors.length > 0) {
        setError(errData.errors.map(e => `${e.field ? e.field + ': ' : ''}${e.message}`).join(' | '));
      } else {
        setError(errData?.message || 'Failed to create hospital');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } finally {
      setLoading(false);
    }
  };

  const handleArrayChange = (index, value) => {
    const newArr = [...formData.facilities];
    newArr[index] = value;
    setFormData({ ...formData, facilities: newArr });
  };

  const addFacility = () => {
    setFormData({ ...formData, facilities: [...formData.facilities, ''] });
  };

  const removeFacility = (index) => {
    const newArr = formData.facilities.filter((_, i) => i !== index);
    setFormData({ ...formData, facilities: newArr });
  };


  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in duration-500 pb-12">
      <div className="flex items-center gap-4">
        <Link to="/admin/hospitals" className="p-2 rounded-md hover:bg-slate-100 text-slate-500">
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Add New Hospital</h1>
          <p className="text-sm text-slate-500 mt-1">Create a new hospital profile in the system.</p>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 text-red-700 p-4 rounded-md border border-red-100 text-sm">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white border border-slate-200 rounded-xl shadow-sm p-6 space-y-8">
        
        {/* Basic Info */}
        <section>
          <h2 className="text-lg font-semibold text-slate-900 border-b pb-2 mb-4">Basic Information</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1">Hospital Name *</label>
              <input type="text" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full border border-slate-300 rounded-md p-2 text-sm focus:ring-[#398f8b] focus:border-[#398f8b]" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Hospital Type *</label>
              <select value={formData.hospitalType} onChange={e => setFormData({...formData, hospitalType: e.target.value})} className="w-full border border-slate-300 rounded-md p-2 text-sm focus:ring-[#398f8b] focus:border-[#398f8b]">
                <option value="CLINIC">Clinic</option>
                <option value="POLYCLINIC">Polyclinic</option>
                <option value="NURSING_HOME">Nursing Home</option>
                <option value="GENERAL_HOSPITAL">General Hospital</option>
                <option value="MULTISPECIALITY">Multispeciality</option>
                <option value="SUPERSPECIALITY">Superspeciality</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Established Year</label>
              <input type="number" min="1800" max={new Date().getFullYear()} value={formData.establishedYear} onChange={e => setFormData({...formData, establishedYear: Number(e.target.value)})} className="w-full border border-slate-300 rounded-md p-2 text-sm focus:ring-[#398f8b] focus:border-[#398f8b]" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
              <textarea rows={3} value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full border border-slate-300 rounded-md p-2 text-sm focus:ring-[#398f8b] focus:border-[#398f8b]"></textarea>
            </div>
          </div>
        </section>

        {/* Contact & Location */}
        <section>
          <h2 className="text-lg font-semibold text-slate-900 border-b pb-2 mb-4">Contact & Location</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
              <input type="text" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} className="w-full border border-slate-300 rounded-md p-2 text-sm focus:ring-[#398f8b] focus:border-[#398f8b]" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
              <input type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full border border-slate-300 rounded-md p-2 text-sm focus:ring-[#398f8b] focus:border-[#398f8b]" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-slate-700 mb-1">Address *</label>
              <input type="text" required value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} className="w-full border border-slate-300 rounded-md p-2 text-sm focus:ring-[#398f8b] focus:border-[#398f8b]" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Locality *</label>
              <input type="text" required value={formData.locality} onChange={e => setFormData({...formData, locality: e.target.value})} className="w-full border border-slate-300 rounded-md p-2 text-sm focus:ring-[#398f8b] focus:border-[#398f8b]" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">City *</label>
              <input type="text" required value={formData.city} onChange={e => setFormData({...formData, city: e.target.value})} className="w-full border border-slate-300 rounded-md p-2 text-sm focus:ring-[#398f8b] focus:border-[#398f8b]" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">State *</label>
              <input type="text" required value={formData.state} onChange={e => setFormData({...formData, state: e.target.value})} className="w-full border border-slate-300 rounded-md p-2 text-sm focus:ring-[#398f8b] focus:border-[#398f8b]" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Pincode *</label>
              <input type="text" required value={formData.pincode} onChange={e => setFormData({...formData, pincode: e.target.value})} className="w-full border border-slate-300 rounded-md p-2 text-sm focus:ring-[#398f8b] focus:border-[#398f8b]" />
            </div>
          </div>
        </section>

        {/* Facilities & Services */}
        <section>
          <h2 className="text-lg font-semibold text-slate-900 border-b pb-2 mb-4">Facilities & Services</h2>
          <div className="grid grid-cols-1 gap-4">
            
            <div className="flex gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={formData.emergencyAvailable} onChange={e => setFormData({...formData, emergencyAvailable: e.target.checked})} className="rounded text-[#398f8b] focus:ring-[#398f8b]" />
                <span className="text-sm font-medium text-slate-700">Emergency Available</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={formData.is24x7} onChange={e => setFormData({...formData, is24x7: e.target.checked})} className="rounded text-[#398f8b] focus:ring-[#398f8b]" />
                <span className="text-sm font-medium text-slate-700">24x7 Service</span>
              </label>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Number of Beds</label>
              <input type="number" min="0" value={formData.numberOfBeds} onChange={e => setFormData({...formData, numberOfBeds: Number(e.target.value)})} className="w-full sm:w-1/3 border border-slate-300 rounded-md p-2 text-sm focus:ring-[#398f8b] focus:border-[#398f8b]" />
            </div>

            <SpecialityMultiSelect
              selected={formData.specialities}
              onChange={(newSpecs) => setFormData({ ...formData, specialities: newSpecs })}
              label="Specialities Provided (Multi-select)"
              placeholder="Click to choose or type to search / add specialities..."
            />
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Facilities</label>
              {formData.facilities.map((fac, i) => (
                <div key={i} className="flex gap-2 mb-2">
                  <input type="text" value={fac} onChange={e => handleArrayChange(i, e.target.value)} placeholder="e.g. ICU, Pharmacy, Blood Bank" className="flex-1 border border-slate-300 rounded-md p-2 text-sm" />
                  {i > 0 && <button type="button" onClick={() => removeFacility(i)} className="text-red-500 px-2">X</button>}
                </div>
              ))}
              <button type="button" onClick={addFacility} className="text-sm text-[#398f8b] font-medium">+ Add Facility</button>
            </div>
          </div>
        </section>

        <div className="pt-4 flex justify-end gap-4 border-t border-slate-200">
          <Link to="/admin/hospitals" className="px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 rounded-md">
            Cancel
          </Link>
          <button type="submit" disabled={loading} className="inline-flex items-center gap-2 px-6 py-2 bg-[#398f8b] text-white text-sm font-semibold rounded-md hover:bg-[#307c79] disabled:opacity-50">
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            Save Hospital
          </button>
        </div>
      </form>
    </div>
  );
}
