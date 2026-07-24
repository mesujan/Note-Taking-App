import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router";
import api from "../lib/axios";
import toast from "react-hot-toast";
import { ArrowLeftIcon, LoaderIcon, Trash2Icon } from "lucide-react";

const NoteDetailPage = () => {
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const navigate = useNavigate();

  const { id } = useParams();

  const handleDelete = async() => {
    if(!window.confirm("Are you sure yu want to delete this note?")) return;

        try{
            await api.delete(`/notes/${id}`);
            toast.success("Notes deleted successfully");
            navigate("/");

        }catch(error){
            toast.error("Error in handleDelete",error);
        }
  }
  
  const handleSave = async() => {

    if(!note.title.trim() || !note.content.trim()){
      toast.error("please add title or content");
      return;
    }

    try{
      await api.put(`/notes/${id}`,note);
      toast.success("note updated successfully");
      navigate("/");
    }catch(error){
      toast.error("Error while updating note");
    }finally{
      setSaving(false);
    }

  }

  useEffect(() => {
    const fetchNote = async () => {
      try {
        const res = await api.get(`/notes/${id}`);
        setNote(res.data);
      } catch (error) {
        toast.error("error fetching data");
      } finally {
        setLoading(false);
      }
    };
    fetchNote();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-base-200 flex items-center justify-center">
        <LoaderIcon className="animate-spin size-10" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-base-200">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center justify-between mb-6">
            <Link to="/" className="btn btn-ghost">
              <ArrowLeftIcon className="h5 w-5" />
              Back to Notes
            </Link>
            <button onClick={handleDelete} className="btn btn-error btn-outline">
              <Trash2Icon className="h5 w-5"/>
              Delete Note
            </button>
          </div>

          <div className="card bg-base-100">
            <div className="car-body">
              <div className="form-control mb-4">
                  <label className="label">
                    <span className="label-text">Title</span>
                  </label>
                  <input
                    type="text"
                    placeholder="Note Title"
                    className="input input-bordered ml-5"
                    value={note.title}
                    onChange={(e) => setNote({ ...note,title: e.target.value})}
                  />
                </div>

                <div className="form-control mb-4">
                  <label className="label">
                    <span className="label-text">Content</span></label>
                  <textarea
                    placeholder="Enter your notes..."
                    className="textarea textarea-bordered ml-5 h-32"
                    value={note.content}
                    onChange={(e) => setNote({ ...note, content: e.target.value})}
                  />
                </div>

                <div className="card-actions justify-end">
                  <button className="btn btn-primary" disabled={saving}
                  onClick={handleSave}
                  >
                    {saving ? "Saving...":"Save Changes"}

                  </button>

                </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default NoteDetailPage;
