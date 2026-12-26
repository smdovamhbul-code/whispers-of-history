import {
    useGetUsersQuery,
    useUpdateUserRoleMutation,
    useDeleteUserMutation,
  } from "../store/apiSlice";
  import { useSelector } from "react-redux";
  import type { RootState } from "../store/store";
  
  export default function AdminUsersPage() {
    const { data: users = [], isLoading, isError } = useGetUsersQuery();
  
    const [updateUserRole, { isLoading: isUpdating }] =
      useUpdateUserRoleMutation();
  
    const [deleteUser, { isLoading: isDeleting }] = useDeleteUserMutation();
  
    const currentUser = useSelector((state: RootState) => state.auth.user);
    const currentUserId = currentUser?._id || currentUser?.id;
  
    async function handleRoleChange(id: string, role: "user" | "admin") {
      try {
        await updateUserRole({ id, role }).unwrap();
        alert("İstifadəçi rolu uğurla dəyişdirildi!");
      } catch {
        alert("Rol dəyişdirilərkən xəta baş verdi.");
      }
    }
  
    async function handleDelete(id: string, name: string) {
      const confirmed = window.confirm(
        `${name} adlı istifadəçini silmək istədiyinizə əminsiniz?`
      );
  
      if (!confirmed) return;
  
      try {
        await deleteUser(id).unwrap();
        alert("İstifadəçi uğurla silindi!");
      } catch {
        alert("İstifadəçi silinərkən xəta baş verdi.");
      }
    }
  
    return (
      <div className="min-h-screen bg-[#f3eadb] p-6">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-3xl font-serif text-[#5b3928] mb-2">
            İstifadəçilərin idarə edilməsi
          </h1>
  
          <p className="text-[#80634e] mb-8">
            Whispers of History — İstifadəçi siyahısı
          </p>
  
          <section className="bg-[#fffaf0] p-6 rounded-xl shadow">
            {isLoading ? (
              <p>İstifadəçilər yüklənir...</p>
            ) : isError ? (
              <p className="text-red-600">
                İstifadəçilər yüklənərkən xəta baş verdi.
              </p>
            ) : users.length === 0 ? (
              <p>İstifadəçi tapılmadı.</p>
            ) : (
              <div className="space-y-4">
                {users.map((user) => {
                  const userId = user._id || user.id;
                  const isCurrentUser = userId === currentUserId;
  
                  return (
                    <div
                      key={userId}
                      className="border border-[#d8c4a8] p-4 rounded-lg flex flex-wrap items-center justify-between gap-4"
                    >
                      <div className="min-w-0 flex-1">
                        <h2 className="font-semibold text-[#5b3928]">
                          {user.name}
                        </h2>
  
                        <p className="text-sm text-[#80634e] break-all">
                          {user.email}
                        </p>
  
                        <p className="text-sm mt-1">
                          Rol: {user.role === "admin" ? "Admin" : "İstifadəçi"}
                        </p>
                      </div>
  
                      <div className="flex flex-col gap-3 w-full sm:w-40 shrink-0">
                        <button
                          type="button"
                          disabled={isUpdating || isCurrentUser}
                          onClick={() =>
                            handleRoleChange(
                              userId,
                              user.role === "admin" ? "user" : "admin"
                            )
                          }
                          className="w-full bg-[#6b4632] text-white px-4 py-2 rounded-lg hover:bg-[#503322] disabled:opacity-50"
                        >
                          {user.role === "admin" ? "İstifadəçi et" : "Admin et"}
                        </button>
  
                        <button
                          type="button"
                          disabled={isDeleting || isCurrentUser || user.role === "admin"}
                          onClick={() => handleDelete(userId, user.name)}
                          style={{
                            backgroundColor: "#b91c1c",
                            color: "#ffffff",
                            width: "100%",
                            padding: "8px 16px",
                            borderRadius: "8px",
                            border: "none",
                            cursor: "pointer",
                          }}
                        >
                          Sil
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      </div>
    );
  }