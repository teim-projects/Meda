import React, { useState, useEffect } from 'react';
import {
  Users,
  UserPlus,
  FolderPlus,
  Search,
  Filter,
  RefreshCw,
  Phone,
  Mail,
  CheckCircle2,
  XCircle,
  Briefcase,
  Layers,
  Trash2,
  Edit
} from 'lucide-react';
import axios from 'axios';
import { API_BASE_URL } from '../../services/apiConfig';
import AddCategoryModal from './AddCategoryModal';
import EditCategoryModal from './EditCategoryModal';
import AddStaffModal from './AddStaffModal';
import EditStaffModal from './EditStaffModal';
import { formatCount } from '../../utils/numberFormat';

const Accounts = () => {
  const [staffList, setStaffList] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');

  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [isEditCategoryModalOpen, setIsEditCategoryModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [isStaffModalOpen, setIsStaffModalOpen] = useState(false);
  const [isEditStaffModalOpen, setIsEditStaffModalOpen] = useState(false);
  const [editingStaff, setEditingStaff] = useState(null);

  const fetchData = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const config = token ? { headers: { Authorization: `Bearer ${token}` } } : {};

      const [catRes, staffRes] = await Promise.all([
        axios.get(`${API_BASE_URL}/api/accounts/categories/`, config),
        axios.get(`${API_BASE_URL}/api/accounts/staff/`, config)
      ]);

      if (Array.isArray(catRes.data)) {
        setCategories(catRes.data);
      }
      if (Array.isArray(staffRes.data)) {
        setStaffList(staffRes.data);
      }
    } catch (err) {
      console.error('Error fetching dynamic staff directory data from API:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCategoryAdded = (newCategory) => {
    setCategories((prev) => [...prev, newCategory]);
    fetchData();
  };

  const handleEditCategoryClick = (cat, e) => {
    if (e) e.stopPropagation();
    setEditingCategory(cat);
    setIsEditCategoryModalOpen(true);
  };

  const handleCategoryUpdated = (updatedCat) => {
    setCategories((prev) =>
      prev.map((c) => (c.id === updatedCat.id ? { ...c, ...updatedCat } : c))
    );
    fetchData();
  };

  const handleDeleteCategory = async (catId, catName, e) => {
    if (e) e.stopPropagation();
    if (!window.confirm(`Are you sure you want to delete category "${catName}"? Staff members in this category will become unassigned.`)) return;

    try {
      const token = localStorage.getItem('token');
      const config = token ? { headers: { Authorization: `Bearer ${token}` } } : {};
      await axios.delete(`${API_BASE_URL}/api/accounts/categories/${catId}/`, config);

      setCategories((prev) => prev.filter((c) => c.id !== catId));
      if (selectedCategory === String(catId)) {
        setSelectedCategory('ALL');
      }
      fetchData();
    } catch (err) {
      console.error('Error deleting category:', err);
      alert('Failed to delete category from database.');
    }
  };

  const handleStaffAdded = (newStaff) => {
    setStaffList((prev) => [newStaff, ...prev]);
    fetchData();
  };

  const handleEditClick = (staff) => {
    setEditingStaff(staff);
    setIsEditStaffModalOpen(true);
  };

  const handleStaffUpdated = (updatedStaff) => {
    setStaffList((prev) =>
      prev.map((s) => (s.id === updatedStaff.id ? { ...s, ...updatedStaff } : s))
    );
    fetchData();
  };

  const handleDeleteStaff = async (id) => {
    if (!window.confirm('Are you sure you want to remove this staff member?')) return;
    try {
      const token = localStorage.getItem('token');
      const config = token ? { headers: { Authorization: `Bearer ${token}` } } : {};
      await axios.delete(`${API_BASE_URL}/api/accounts/staff/${id}/`, config);
    } catch (err) {
      console.error('Error deleting staff member:', err);
    }
    setStaffList((prev) => prev.filter((s) => s.id !== id));
    fetchData();
  };

  const getCategoryStaffCount = (catId, catName) => {
    return staffList.filter((staff) => {
      if (!staff) return false;
      const sCatId = typeof staff.category === 'object' ? staff.category?.id : staff.category;
      return String(sCatId) === String(catId) || staff.category_name === catName;
    }).length;
  };

  const filteredStaff = staffList.filter((staff) => {
    const query = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !query ||
      staff.name?.toLowerCase().includes(query) ||
      staff.email?.toLowerCase().includes(query) ||
      staff.phone?.toLowerCase().includes(query) ||
      staff.role?.toLowerCase().includes(query) ||
      staff.category_name?.toLowerCase().includes(query);

    const sCatId = typeof staff.category === 'object' ? staff.category?.id : staff.category;
    const matchesCategory =
      selectedCategory === 'ALL' ||
      String(sCatId) === String(selectedCategory) ||
      staff.category_name === categories.find(c => String(c.id) === String(selectedCategory))?.name;

    const staffStatus = (staff.status || 'Active').toLowerCase();
    const matchesStatus =
      statusFilter === 'ALL' || staffStatus === statusFilter.toLowerCase();

    return matchesSearch && matchesCategory && matchesStatus;
  });

  return (
    <div className="accounts-container animate-fade-in">
      {/* Top Action Header */}
      <div className="accounts-header">
        <div className="ah-title-wrap">
          <div className="ah-icon-badge">
            <Users size={16} />
          </div>
          <div>
            <h2>Staff & Accounts Directory</h2>
            <p>Manage MEDA staff members, roles, and organizational divisions</p>
          </div>
        </div>

        {/* Top Right Actions */}
        <div className="ah-actions">
          <button
            className="btn-outline-green"
            onClick={() => setIsCategoryModalOpen(true)}
          >
            <FolderPlus size={16} />
            <span>Add Category</span>
          </button>

          <button
            className="btn-primary"
            onClick={() => setIsStaffModalOpen(true)}
          >
            <UserPlus size={16} />
            <span>Add Staff Member</span>
          </button>
        </div>
      </div>

      {/* Category Summary & Filter Bar */}
      <div className="categories-summary-bar light-card">
        <div className="cs-title">
          <Layers size={15} color="#1e2e66" /> <span>Categories ({formatCount(categories.length)}):</span>
        </div>
        <div className="category-pills">
          <button
            className={`cat-pill ${selectedCategory === 'ALL' ? 'active' : ''}`}
            onClick={() => setSelectedCategory('ALL')}
          >
            All Staff ({formatCount(staffList.length)})
          </button>
          {categories.map((cat) => (
            <div
              key={cat.id}
              className={`cat-pill-item ${selectedCategory === String(cat.id) ? 'active' : ''}`}
            >
              <button
                className="cat-pill-btn"
                onClick={() => setSelectedCategory(String(cat.id))}
              >
                <span>{cat.name}</span>
                <span className="cat-count">({formatCount(getCategoryStaffCount(cat.id, cat.name))})</span>
              </button>
              <div className="cat-pill-actions">
                <button
                  className="cat-act-icon edit"
                  onClick={(e) => handleEditCategoryClick(cat, e)}
                  title={`Edit category "${cat.name}"`}
                >
                  <Edit size={12} />
                </button>
                <button
                  className="cat-act-icon delete"
                  onClick={(e) => handleDeleteCategory(cat.id, cat.name, e)}
                  title={`Delete category "${cat.name}"`}
                >
                  <Trash2 size={11} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Enhanced Staff Directory Card (Integrated Controls + Table) */}
      <div className="staff-table-card">
        {/* Card Header Bar */}
        <div className="staff-card-header">
          <div className="sch-left">
            <div className="sch-icon-box">
              <Users size={16} />
            </div>
            <div>
              <div className="sch-title-row">
                <h3>Staff Directory</h3>
              </div>
            </div>
          </div>

          <div className="sch-controls">
            {/* Search Input */}
            <div className="search-filter-box">
              <Search size={14} className="sf-icon" />
              <input
                type="text"
                placeholder="Search name, email, phone, role..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input-field sf-input"
              />
            </div>

            {/* Category Dropdown */}
            <div className="filter-dropdown-wrap">
              <Filter size={13} className="fd-icon" />
              <select
                className="select-filter"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                aria-label="Filter by category"
              >
                <option value="ALL">All Categories</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
            </div>

            {/* Status Filter Pills */}
            <div className="status-filter-group" role="group" aria-label="Filter by status">
              {['ALL', 'Active', 'Inactive'].map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`sf-status-btn ${statusFilter === st ? 'active' : ''}`}
                >
                  {st === 'ALL' ? 'All' : st}
                </button>
              ))}
            </div>

            <button className="btn-icon-light" onClick={fetchData} title="Refresh Staff Data" aria-label="Refresh Staff Data">
              <RefreshCw size={14} className={loading ? 'spin' : ''} />
            </button>
          </div>
        </div>

        {/* Staff Table */}
        <div className="table-wrapper">
          <table className="staff-table">
            <thead>
              <tr>
                <th className="col-sr">#</th>
                <th>Staff Member</th>
                <th>Category</th>
                <th>Designation / Role</th>
                <th>Contact Info</th>
                <th>Status</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading && staffList.length === 0 ? (
                <tr>
                  <td colSpan="7" className="table-empty">
                    <div className="empty-state-box">
                      <RefreshCw size={20} className="spin empty-icon-spin" />
                      <div className="empty-title">Loading staff directory...</div>
                    </div>
                  </td>
                </tr>
              ) : filteredStaff.length === 0 ? (
                <tr>
                  <td colSpan="7" className="table-empty">
                    <div className="empty-state-box">
                      <div className="empty-circle">
                        <Users size={22} />
                      </div>
                      <div className="empty-title">
                        {staffList.length === 0 ? 'No Staff Members Added Yet' : 'No Matching Staff Members'}
                      </div>
                      <div className="empty-sub">
                        {staffList.length === 0
                          ? 'Click "Add Staff Member" above to create your first staff account.'
                          : 'Try clearing your search or switching category/status filters.'}
                      </div>
                      {(searchQuery || selectedCategory !== 'ALL' || statusFilter !== 'ALL') && (
                        <button
                          type="button"
                          className="btn-clear-filters"
                          onClick={() => {
                            setSearchQuery('');
                            setSelectedCategory('ALL');
                            setStatusFilter('ALL');
                          }}
                        >
                          Clear Filters
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ) : (
                filteredStaff.map((staff, idx) => {
                  const statusLabel = staff.status || 'Active';
                  const isActive = statusLabel.toLowerCase() === 'active';
                  const initial = (staff.name || 'S').trim().charAt(0).toUpperCase();

                  return (
                    <tr key={staff.id} className="table-row-hover">
                      <td className="col-sr-cell">{idx + 1}</td>

                      <td>
                        <div className="user-cell">
                          <div className="staff-avatar">{initial}</div>
                          <div className="staff-meta">
                            <span className="staff-name">{staff.name || 'Unnamed Staff'}</span>
                            <span className="staff-id">ID #{staff.id}</span>
                          </div>
                        </div>
                      </td>

                      <td>
                        <span className="category-tag">
                          <Briefcase size={11} />
                          <span>{staff.category_name || 'General'}</span>
                        </span>
                      </td>

                      <td className="role-cell">
                        <span className="role-badge">{staff.role || 'Staff'}</span>
                      </td>

                      <td>
                        <div className="contact-cell">
                          <div className="contact-line">
                            <Mail size={12} className="contact-ico" />
                            <span>{staff.email || '-'}</span>
                          </div>
                          {staff.phone && (
                            <div className="contact-line phone">
                              <Phone size={11} className="contact-ico" />
                              <span>{staff.phone}</span>
                            </div>
                          )}
                        </div>
                      </td>

                      <td>
                        <span className={`status-pill ${isActive ? 'active' : 'inactive'}`}>
                          <span className="status-dot" />
                          {statusLabel}
                        </span>
                      </td>

                      <td className="text-right">
                        <div className="action-buttons-cell">
                          <button
                            className="btn-action edit"
                            onClick={() => handleEditClick(staff)}
                            title="Edit Staff Details"
                            aria-label={`Edit ${staff.name}`}
                          >
                            <Edit size={13} />
                          </button>

                          <button
                            className="btn-action danger"
                            onClick={() => handleDeleteStaff(staff.id)}
                            title="Remove Staff Member"
                            aria-label={`Remove ${staff.name}`}
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Popups / Modals */}
      <AddCategoryModal
        isOpen={isCategoryModalOpen}
        onClose={() => setIsCategoryModalOpen(false)}
        onCategoryAdded={handleCategoryAdded}
      />

      <EditCategoryModal
        isOpen={isEditCategoryModalOpen}
        onClose={() => setIsEditCategoryModalOpen(false)}
        onCategoryUpdated={handleCategoryUpdated}
        category={editingCategory}
      />

      <AddStaffModal
        isOpen={isStaffModalOpen}
        onClose={() => setIsStaffModalOpen(false)}
        onStaffAdded={handleStaffAdded}
        categories={categories}
      />

      <EditStaffModal
        isOpen={isEditStaffModalOpen}
        onClose={() => setIsEditStaffModalOpen(false)}
        onStaffUpdated={handleStaffUpdated}
        staff={editingStaff}
        categories={categories}
      />

      <style>{`
        .accounts-container {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .cat-pill-item {
          display: inline-flex;
          align-items: center;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 16px;
          padding: 2px 6px 2px 10px;
          gap: 4px;
          transition: all 0.2s ease;
        }

        .cat-pill-item:hover {
          border-color: #cbd5e1;
          background: #f1f5f9;
        }

        .cat-pill-item.active {
          background: #1e2e66;
          border-color: #1e2e66;
          color: #ffffff;
        }

        .cat-pill-btn {
          background: transparent;
          border: none;
          color: inherit;
          font-size: 0.72rem;
          font-weight: 700;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 4px;
          padding: 3px 0;
          white-space: nowrap;
        }

        .cat-pill-item.active .cat-pill-btn {
          color: #ffffff;
        }

        .cat-count {
          opacity: 0.85;
          font-size: 0.68rem;
        }

        .cat-pill-actions {
          display: flex;
          align-items: center;
          gap: 2px;
          margin-left: 2px;
        }

        .cat-act-icon {
          background: transparent;
          border: none;
          border-radius: 50%;
          width: 20px;
          height: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          color: #64748b;
          transition: all 0.15s ease;
          padding: 0;
        }

        .cat-pill-item.active .cat-act-icon {
          color: rgba(255, 255, 255, 0.85);
        }

        .cat-act-icon.edit:hover {
          background: rgba(59, 130, 246, 0.15);
          color: #2563eb;
        }

        .cat-pill-item.active .cat-act-icon.edit:hover {
          background: rgba(255, 255, 255, 0.25);
          color: #ffffff;
        }

        .cat-act-icon.delete:hover {
          background: rgba(239, 68, 68, 0.15);
          color: #dc2626;
        }

        .cat-pill-item.active .cat-act-icon.delete:hover {
          background: rgba(239, 68, 68, 0.4);
          color: #ffffff;
        }


        .accounts-header {
          padding: 13px 22px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: linear-gradient(125deg, #16224d 0%, #1e2e66 55%, #121b3d 100%);
          border-radius: 16px;
          color: #ffffff;
          border: 1px solid rgba(30, 46, 102, 0.35);
          box-shadow: 0 2px 8px rgba(15, 23, 42, 0.08);
        }

        .ah-title-wrap {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .ah-icon-badge {
          width: 32px;
          height: 32px;
          border-radius: 8px;
          background: rgba(255, 255, 255, 0.1);
          color: #c7d3ef;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid rgba(255, 255, 255, 0.15);
          flex-shrink: 0;
        }

        .ah-title-wrap h2 {
          font-size: 0.8125rem;
          font-weight: 800;
          color: #ffffff;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          line-height: 1.3;
        }

        .ah-title-wrap p {
          font-size: 0.6875rem;
          font-weight: 500;
          color: rgba(219, 227, 244, 0.78);
          margin-top: 2px;
        }

        .ah-actions {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .btn-primary {
          background: #31478f;
          border: none;
          color: #ffffff;
          font-weight: 700;
          padding: 6px 14px;
          border-radius: 6px;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.75rem;
          box-shadow: 0 3px 10px rgba(49, 71, 143, 0.32);
          transition: all 0.2s ease;
        }

        .btn-primary:hover {
          background: #40569b;
          transform: translateY(-1px);
        }

        .btn-outline-green {
          background: rgba(255, 255, 255, 0.12);
          border: 1px solid rgba(199, 211, 239, 0.4);
          color: #dbe3f4;
          font-weight: 700;
          padding: 6px 14px;
          border-radius: 6px;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.75rem;
          transition: all 0.2s ease;
        }

        .btn-outline-green:hover {
          background: rgba(255, 255, 255, 0.22);
          border-color: #ffffff;
          color: #ffffff;
          transform: translateY(-1px);
        }

        .categories-summary-bar {
          padding: 10px 16px;
          display: flex;
          align-items: center;
          gap: 14px;
          background: #ffffff;
          border-radius: 12px;
          border: 1px solid #e2e8f0;
          overflow-x: auto;
        }

        .cs-title {
          display: flex;
          align-items: center;
          gap: 5px;
          font-size: 0.75rem;
          font-weight: 800;
          color: #475569;
          white-space: nowrap;
        }

        .category-pills {
          display: flex;
          align-items: center;
          gap: 6px;
          overflow-x: auto;
        }

        .cat-pill {
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          color: #64748b;
          font-size: 0.72rem;
          font-weight: 700;
          padding: 4px 10px;
          border-radius: 16px;
          cursor: pointer;
          white-space: nowrap;
          transition: all 0.2s ease;
        }

        .cat-pill:hover {
          color: #0f172a;
          border-color: #cbd5e1;
        }

        .cat-pill.active {
          background: #1e2e66;
          color: #ffffff;
          border-color: #1e2e66;
        }

        .search-filter-box {
          position: relative;
          width: 240px;
          max-width: 100%;
        }

        .sf-icon {
          position: absolute;
          left: 11px;
          top: 50%;
          transform: translateY(-50%);
          color: #94a3b8;
          pointer-events: none;
        }

        .sf-input {
          padding: 6px 12px 6px 32px;
          font-size: 0.76rem;
          border-radius: 9px;
          background: #f8fafc;
        }

        .filter-dropdown-wrap {
          position: relative;
        }

        .fd-icon {
          position: absolute;
          left: 10px;
          top: 50%;
          transform: translateY(-50%);
          color: #64748b;
          pointer-events: none;
        }

        .select-filter {
          padding: 6px 12px 6px 29px;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 9px;
          color: #334155;
          font-size: 0.74rem;
          font-weight: 600;
          outline: none;
          cursor: pointer;
        }

        .select-filter:focus {
          border-color: #1e2e66;
          background: #ffffff;
        }

        .status-filter-group {
          display: inline-flex;
          align-items: center;
          background: #f1f5f9;
          border: 1px solid #e2e8f0;
          border-radius: 9px;
          padding: 2px;
          gap: 2px;
        }

        .sf-status-btn {
          border: none;
          background: transparent;
          color: #64748b;
          font-size: 0.72rem;
          font-weight: 700;
          padding: 4px 10px;
          border-radius: 7px;
          cursor: pointer;
          transition: all 0.15s ease;
        }

        .sf-status-btn:hover {
          color: #0f172a;
        }

        .sf-status-btn.active {
          background: #1e2e66;
          color: #ffffff;
          box-shadow: 0 1px 4px rgba(30, 46, 102, 0.2);
        }

        .btn-icon-light {
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          color: #475569;
          width: 32px;
          height: 32px;
          border-radius: 9px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.15s ease;
        }

        .btn-icon-light:hover {
          background: #eef2fb;
          border-color: #c7d3ef;
          color: #1e2e66;
        }

        .staff-table-card {
          background: #ffffff;
          border: 1.5px solid #e2e8f0;
          border-radius: 14px;
          box-shadow: 0 4px 18px rgba(15, 23, 42, 0.04);
          overflow: hidden;
        }

        .staff-card-header {
          padding: 12px 18px;
          border-bottom: 1px solid #e2e8f0;
          background: #ffffff;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }

        .sch-left {
          display: flex;
          align-items: center;
          gap: 11px;
        }

        .sch-icon-box {
          width: 34px;
          height: 34px;
          border-radius: 9px;
          background: #eef2fb;
          border: 1px solid #c7d3ef;
          color: #1e2e66;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .sch-title-row {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-wrap: wrap;
        }

        .sch-title-row h3 {
          font-size: 0.92rem;
          font-weight: 800;
          color: #0f172a;
          margin: 0;
          letter-spacing: -0.2px;
        }

        .sch-controls {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 8px;
        }

        .table-wrapper {
          overflow-x: auto;
        }

        .staff-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
          min-width: 760px;
        }

        .staff-table thead tr {
          background: #f1f5f9;
        }

        .staff-table th {
          padding: 10px 14px;
          font-size: 0.68rem;
          font-weight: 800;
          color: #1e293b;
          border-bottom: 2px solid #cbd5e1;
          border-right: 1px solid #e2e8f0;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          white-space: nowrap;
        }

        .staff-table th:last-child {
          border-right: none;
        }

        .staff-table th.col-sr,
        .staff-table td.col-sr-cell {
          width: 48px;
          text-align: center;
          color: #64748b;
          font-weight: 700;
          font-size: 0.75rem;
          font-variant-numeric: tabular-nums;
        }

        .staff-table td {
          padding: 10px 14px;
          font-size: 0.82rem;
          border-bottom: 1px solid #f1f5f9;
          vertical-align: middle;
        }

        .staff-table tbody tr:nth-of-type(even) {
          background: #fafcff;
        }

        .staff-table tbody tr {
          transition: background-color 0.15s ease;
        }

        .staff-table tbody tr:hover {
          background: #eef2fb;
        }

        .user-cell {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .staff-avatar {
          width: 32px;
          height: 32px;
          border-radius: 9px;
          background: linear-gradient(135deg, #16224d 0%, #31478f 100%);
          color: #ffffff;
          font-weight: 800;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.82rem;
          flex-shrink: 0;
          box-shadow: 0 2px 6px rgba(30, 46, 102, 0.22);
        }

        .staff-meta {
          display: flex;
          flex-direction: column;
          min-width: 0;
        }

        .staff-name {
          font-weight: 700;
          color: #0f172a;
          font-size: 0.84rem;
          line-height: 1.25;
        }

        .staff-id {
          font-size: 0.68rem;
          font-weight: 600;
          color: #64748b;
          font-variant-numeric: tabular-nums;
        }

        .category-tag {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 3px 9px;
          border-radius: 7px;
          background: #eef2fb;
          color: #1e2e66;
          font-size: 0.72rem;
          font-weight: 700;
          border: 1px solid #c7d3ef;
          white-space: nowrap;
        }

        .role-cell {
          font-weight: 600;
          color: #334155;
        }

        .role-badge {
          display: inline-block;
          padding: 3px 8px;
          border-radius: 6px;
          background: #f8fafc;
          border: 1px solid #e2e8f0;
          color: #334155;
          font-size: 0.74rem;
          font-weight: 600;
        }

        .contact-cell {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .contact-line {
          display: flex;
          align-items: center;
          gap: 5px;
          font-size: 0.76rem;
          font-weight: 500;
          color: #334155;
        }

        .contact-ico {
          color: #64748b;
          flex-shrink: 0;
        }

        .contact-line.phone {
          color: #64748b;
          font-size: 0.71rem;
          font-variant-numeric: tabular-nums;
        }

        .status-pill {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 3px 9px;
          border-radius: 999px;
          font-size: 0.7rem;
          font-weight: 800;
          border: 1px solid transparent;
          white-space: nowrap;
        }

        .status-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          display: inline-block;
        }

        .status-pill.active {
          background: #eef2fb;
          color: #1e2e66;
          border-color: #c7d3ef;
        }

        .status-pill.active .status-dot {
          background: #1e2e66;
        }

        .status-pill.inactive {
          background: #fef2f2;
          color: #b91c1c;
          border-color: #fecaca;
        }

        .status-pill.inactive .status-dot {
          background: #dc2626;
        }

        .text-right { text-align: right; }

        .action-buttons-cell {
          display: inline-flex;
          align-items: center;
          justify-content: flex-end;
          gap: 6px;
        }

        .btn-action.edit {
          background: #eef2fb;
          border: 1px solid #c7d3ef;
          color: #1e2e66;
          width: 28px;
          height: 28px;
          border-radius: 7px;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          transition: all 0.15s ease;
        }

        .btn-action.edit:hover {
          background: #dbe4f6;
          border-color: #8aa0d8;
          color: #16224d;
          transform: translateY(-1px);
        }

        .btn-action.danger {
          background: #fef2f2;
          border: 1px solid #fecaca;
          color: #dc2626;
          width: 28px;
          height: 28px;
          border-radius: 7px;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          transition: all 0.15s ease;
        }

        .btn-action.danger:hover {
          background: #fee2e2;
          border-color: #fca5a5;
          color: #b91c1c;
          transform: translateY(-1px);
        }

        .table-empty {
          text-align: center;
          padding: 36px 20px;
          color: #64748b;
        }

        .empty-state-box {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 6px;
          max-width: 360px;
          margin: 0 auto;
        }

        .empty-circle {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: #f1f5f9;
          color: #64748b;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 4px;
        }

        .empty-icon-spin {
          color: #1e2e66;
          margin-bottom: 4px;
        }

        .empty-title {
          font-size: 0.9rem;
          font-weight: 800;
          color: #0f172a;
        }

        .empty-sub {
          font-size: 0.76rem;
          color: #64748b;
        }

        .btn-clear-filters {
          margin-top: 6px;
          padding: 5px 12px;
          border-radius: 8px;
          border: 1px solid #c7d3ef;
          background: #eef2fb;
          color: #1e2e66;
          font-size: 0.74rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.15s ease;
        }

        .btn-clear-filters:hover {
          background: #dbe4f6;
        }

        .spin {
          animation: spin 1s linear infinite;
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        /* Mobile View Alignments & Responsive Controls */
        @media (max-width: 680px) {
          .accounts-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 12px;
          }

          .ah-actions {
            width: 100%;
            display: flex;
            gap: 8px;
          }

          .ah-actions button {
            flex: 1;
            justify-content: center;
            padding: 8px 10px;
            font-size: 0.78rem;
          }

          .categories-summary-bar {
            flex-direction: column;
            align-items: flex-start;
            gap: 10px;
          }

          .category-pills {
            width: 100%;
            overflow-x: auto;
            padding-bottom: 4px;
            flex-wrap: nowrap;
          }

          .cat-pill {
            white-space: nowrap;
            flex-shrink: 0;
          }

          .staff-card-header {
            flex-direction: column;
            align-items: stretch;
          }

          .sch-controls {
            width: 100%;
          }

          .search-filter-box {
            max-width: 100%;
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
};

export default Accounts;
