export async function tryCatch(promise){
  try {
    return { success: true, data: await promise }
  } catch(error){
    return { success: false, error: error?.message }
  }
}