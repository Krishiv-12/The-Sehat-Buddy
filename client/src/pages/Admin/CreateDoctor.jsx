import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { adminService } from '../../services/adminService';
import { ArrowLeft, Loader2 } from 'lucide-react';
import SpecialityMultiSelect from '../../components/common/SpecialityMultiSelect';

export default function CreateDoctor() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    gender: 'MALE',
    specialities: [],
    qualifications: [''],
    experience: 0,
    registrationNumber: '',
    registrationCouncil: '',
    languages: ['English'],
    about: '',
    consultationFee: 500,
    consultationType: 'IN_PERSON',
    locations: [{ address: '', locality: '', city: '', state: '', pincode: '' }],
    availability: [{ day: 'MONDAY', startTime: '09:00', endTime: '17:00' }],
    isActive: true,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.specialities || formData.specialities.length === 0) {
      setError('Please select at least one speciality.');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const validQualifications = formData.qualifications.filter(q => q.trim());
    if (validQualifications.length === 0) {
      setError('Please add at least one qualification (e.g. MBBS).');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // Check locations: if user started entering a location, ensure all required fields are present
    for (let i = 0; i < formData.locations.length; i++) {
      const loc = formData.locations[i];
      const hasAny = loc.address || loc.locality || loc.city || loc.state || loc.pincode;
      if (hasAny) {
        if (!loc.address || !loc.locality || !loc.city || !loc.state || !loc.pincode) {
          setError(`Clinic Location #${i + 1} is incomplete. Please fill Address, Locality, City, State, and Pincode (or clear it).`);
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
      }
    }

    const validLocations = formData.locations
      .filter(loc => loc.address && loc.locality && loc.city && loc.state && loc.pincode)
      .map(loc => ({
        address: loc.address.trim(),
        locality: loc.locality.trim(),
        city: loc.city.trim(),
        state: loc.state.trim(),
        pincode: loc.pincode.trim(),
      }));

    const validAvailability = formData.availability.filter(a => a.startTime && a.endTime);

    setLoading(true);
    setError(null);
    try {
      const payload = {
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        gender: formData.gender,
        specialities: formData.specialities,
        qualifications: validQualifications,
        experience: Number(formData.experience) || 0,
        consultationFee: Number(formData.consultationFee) || 0,
        consultationType: formData.consultationType,
        isActive: formData.isActive !== false,
      };

      if (formData.registrationNumber?.trim()) payload.registrationNumber = formData.registrationNumber.trim();
      if (formData.registrationCouncil?.trim()) payload.registrationCouncil = formData.registrationCouncil.trim();
      if (formData.about?.trim()) payload.about = formData.about.trim();
      if (formData.profileImage?.trim()) payload.profileImage = formData.profileImage.trim();

      const validLanguages = formData.languages.filter(l => l.trim());
      if (validLanguages.length > 0) payload.languages = validLanguages;
      if (validLocations.length > 0) payload.locations = validLocations;
      if (validAvailability.length > 0) payload.availability = validAvailability;

      await adminService.createDoctor(payload);
      navigate('/admin/doctors');
    } catch (err) {
      const errData = err.response?.data;
      if (errData?.errors && Array.isArray(errData.errors) && errData.errors.length > 0) {
        setError(errData.errors.map(e => `${e.field ? e.field + ': ' : ''}${e.message}`).join(' | '));
      } else {
        setError(errData?.message || 'Failed to create doctor');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } finally {
      setLoading(false);
    }
  };

  const handleArrayChange = (index, field, value, type) => {
    const newArr = [...formData[type]];
    if (typeof newArr[index] === 'object') {
      newArr[index][field] = value;
    } else {
      newArr[index] = value;
    }
    setFormData({ ...formData, [type]: newArr });
  };

  const addArrayItem = (type, defaultObj) => {
    setFormData({ ...formData, [type]: [...formData[type], defaultObj] });
  };

  const removeArrayItem = (index, type) => {
    const newArr = formData[type].filter((_, i) => i !== index);
    setFormData({ ...formData, [type]: newArr });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in duration-500 pb-12">
      <div className="flex items-center gap-4">
        <Link to="/admin/doctors" className="p-2 rounded-md hover:bg-slate-100 text-slate-500">
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Add New Doctor</h1>
          <p className="text-sm text-slate-500 mt-1">Create a new doctor profile in the system.</p>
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
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">First Name *</label>
              <input type="text" required value={formData.firstName} onChange={e => setFormData({...formData, firstName: e.target.value})} className="w-full border border-slate-300 rounded-md p-2 text-sm focus:ring-[#398f8b] focus:border-[#398f8b]" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Last Name *</label>
              <input type="text" required value={formData.lastName} onChange={e => setFormData({...formData, lastName: e.target.value})} className="w-full border border-slate-300 rounded-md p-2 text-sm focus:ring-[#398f8b] focus:border-[#398f8b]" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Gender *</label>
              <select value={formData.gender} onChange={e => setFormData({...formData, gender: e.target.value})} className="w-full border border-slate-300 rounded-md p-2 text-sm focus:ring-[#398f8b] focus:border-[#398f8b]">
                <option value="MALE">Male</option>
                <option value="FEMALE">Female</option>
                <option value="OTHER">Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Experience (Years) *</label>
              <input type="number" required min="0" value={formData.experience} onChange={e => setFormData({...formData, experience: Number(e.target.value)})} className="w-full border border-slate-300 rounded-md p-2 text-sm focus:ring-[#398f8b] focus:border-[#398f8b]" />
            </div>
          </div>
        </section>

        {/* Professional Info */}
        <section>
          <h2 className="text-lg font-semibold text-slate-900 border-b pb-2 mb-4">Professional Details</h2>
          <div className="grid grid-cols-1 gap-4">
            <SpecialityMultiSelect
              selected={formData.specialities}
              onChange={(newSpecs) => setFormData({ ...formData, specialities: newSpecs })}
              label="Specialities (Multi-select)"
              required={true}
              placeholder="Click to choose or type to search / add specialities..."
            />
            
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Qualifications *</label>
              {formData.qualifications.map((q, i) => (
                <div key={i} className="flex gap-2 mb-2">
                  <input type="text" value={q} onChange={e => handleArrayChange(i, null, e.target.value, 'qualifications')} placeholder="e.g. MBBS, MD" className="flex-1 border border-slate-300 rounded-md p-2 text-sm" />
                  {i > 0 && <button type="button" onClick={() => removeArrayItem(i, 'qualifications')} className="text-red-500 px-2">X</button>}
                </div>
              ))}
              <button type="button" onClick={() => addArrayItem('qualifications', '')} className="text-sm text-[#398f8b] font-medium">+ Add Qualification</button>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Consultation Fee (₹) *</label>
                <input type="number" required min="0" value={formData.consultationFee} onChange={e => setFormData({...formData, consultationFee: Number(e.target.value)})} className="w-full border border-slate-300 rounded-md p-2 text-sm focus:ring-[#398f8b] focus:border-[#398f8b]" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Consultation Type *</label>
                <select value={formData.consultationType} onChange={e => setFormData({...formData, consultationType: e.target.value})} className="w-full border border-slate-300 rounded-md p-2 text-sm focus:ring-[#398f8b] focus:border-[#398f8b]">
                  <option value="IN_PERSON">In Person</option>
                  <option value="ONLINE">Online</option>
                  <option value="BOTH">Both</option>
                </select>
              </div>
            </div>
          </div>
        </section>

        {/* Locations */}
        <section>
          <h2 className="text-lg font-semibold text-slate-900 border-b pb-2 mb-4">Clinic Locations</h2>
          {formData.locations.map((loc, i) => (
            <div key={i} className="p-4 border border-slate-100 rounded-md bg-slate-50 mb-3 space-y-3 relative">
              {i > 0 && <button type="button" onClick={() => removeArrayItem(i, 'locations')} className="absolute top-2 right-2 text-red-500 text-xs">Remove</button>}
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Address</label>
                <input type="text" value={loc.address} onChange={e => handleArrayChange(i, 'address', e.target.value, 'locations')} className="w-full border border-slate-300 rounded-md p-1.5 text-sm" />
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Locality</label>
                  <input type="text" value={loc.locality} onChange={e => handleArrayChange(i, 'locality', e.target.value, 'locations')} className="w-full border border-slate-300 rounded-md p-1.5 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">City</label>
                  <input type="text" value={loc.city} onChange={e => handleArrayChange(i, 'city', e.target.value, 'locations')} className="w-full border border-slate-300 rounded-md p-1.5 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">State</label>
                  <input type="text" value={loc.state} onChange={e => handleArrayChange(i, 'state', e.target.value, 'locations')} className="w-full border border-slate-300 rounded-md p-1.5 text-sm" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Pincode</label>
                  <input type="text" value={loc.pincode} onChange={e => handleArrayChange(i, 'pincode', e.target.value, 'locations')} className="w-full border border-slate-300 rounded-md p-1.5 text-sm" />
                </div>
              </div>
            </div>
          ))}
          <button type="button" onClick={() => addArrayItem('locations', { address: '', locality: '', city: '', state: '', pincode: '' })} className="text-sm text-[#398f8b] font-medium">+ Add Another Location</button>
        </section>

        {/* Availability */}
        <section>
          <h2 className="text-lg font-semibold text-slate-900 border-b pb-2 mb-4">Availability Schedule</h2>
          {formData.availability.map((avail, i) => (
            <div key={i} className="flex flex-wrap items-end gap-3 mb-3">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Day</label>
                <select value={avail.day} onChange={e => handleArrayChange(i, 'day', e.target.value, 'availability')} className="border border-slate-300 rounded-md p-1.5 text-sm">
                  {['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'].map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Start Time</label>
                <input type="time" value={avail.startTime} onChange={e => handleArrayChange(i, 'startTime', e.target.value, 'availability')} className="border border-slate-300 rounded-md p-1.5 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">End Time</label>
                <input type="time" value={avail.endTime} onChange={e => handleArrayChange(i, 'endTime', e.target.value, 'availability')} className="border border-slate-300 rounded-md p-1.5 text-sm" />
              </div>
              {i > 0 && <button type="button" onClick={() => removeArrayItem(i, 'availability')} className="text-red-500 text-sm mb-2 px-2">Remove</button>}
            </div>
          ))}
          <button type="button" onClick={() => addArrayItem('availability', { day: 'MONDAY', startTime: '09:00', endTime: '17:00' })} className="text-sm text-[#398f8b] font-medium">+ Add Time Slot</button>
        </section>

        <div className="pt-4 flex justify-end gap-4 border-t border-slate-200">
          <Link to="/admin/doctors" className="px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 rounded-md">
            Cancel
          </Link>
          <button type="submit" disabled={loading} className="inline-flex items-center gap-2 px-6 py-2 bg-[#398f8b] text-white text-sm font-semibold rounded-md hover:bg-[#307c79] disabled:opacity-50">
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            Save Doctor
          </button>
        </div>
      </form>
    </div>
  );
}
