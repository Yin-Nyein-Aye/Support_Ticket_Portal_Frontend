import { useState } from "react";
import EditOrgModal from "./EditOrgModal";
import DeleteConfirmModal from "../DeleteConfirmModal";
import OrganizationForm from "./OrganizationForm";
import OrganizationList from "./OrganizationList";

import { 
  useOrganizations, 
  useCreateOrganization, 
  useUpdateOrganization,
  useDeleteOrganization
} from "../../hooks/useOrganization";

const OrganizationView = () => {
  const { data: orgs, isLoading } = useOrganizations();
  const createMutation = useCreateOrganization();
  const updateMutation = useUpdateOrganization();
  const deleteMutation = useDeleteOrganization();

  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [selectedOrg, setSelectedOrg] = useState(null);
  const [successMsg, setSuccessMsg] = useState("");

  const triggerSuccess = (msg) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(""), 5000);
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    const name = new FormData(e.target).get("orgName");
    createMutation.mutate({ name }, {
      onSuccess: (res) => {
        triggerSuccess(res.message || "Organization created!");
        e.target.reset();
      }
    });
  };

  const handleSaveEdit = (updatedOrg) => {
    updateMutation.mutate({ id: updatedOrg.id, updates: { name: updatedOrg.name } }, {
      onSuccess: (res) => {
        setIsEditOpen(false);
        triggerSuccess(res?.message || "Updated successfully!");
      }
    });
  };

  const handleConfirmDelete = () => {
    if (selectedOrg) {
      deleteMutation.mutate(selectedOrg.id, {
        onSuccess: (res) => {
          setIsDeleteOpen(false);
          setSelectedOrg(null);
          triggerSuccess(res?.message || "Deleted successfully!");
        }
      });
    }
  };

  const getError = () => {
    const err = createMutation.error?.response?.data;
    return err?.errors?.name ? err.errors.name[0] : err?.message;
  };

  return (
    <div className="flex flex-col lg:flex-row h-full overflow-hidden bg-white font-inter">
      <OrganizationForm 
        onSubmit={handleCreate} 
        successMsg={successMsg} 
        errorMsg={createMutation.isError ? getError() : null}
        isPending={createMutation.isPending}
      />

      <div className="flex-1 p-4 md:p-8 bg-slate-50/50 overflow-y-auto">
        <div className="max-w-4xl mx-auto">
          {isLoading ? (
            <div className="p-8 text-center text-slate-500">Loading...</div>
          ) : (
            <OrganizationList 
              orgs={orgs} 
              onEdit={(o) => { setSelectedOrg(o); setIsEditOpen(true); }}
              onDelete={(o) => { setSelectedOrg(o); setIsDeleteOpen(true); }}
            />
          )}
        </div>
      </div>

      <EditOrgModal isOpen={isEditOpen} onClose={() => setIsEditOpen(false)} orgData={selectedOrg} onSave={handleSaveEdit} />
      <DeleteConfirmModal isOpen={isDeleteOpen} onClose={() => setIsDeleteOpen(false)} onConfirm={handleConfirmDelete} title={selectedOrg?.name} />
    </div>
  );
};

export default OrganizationView;