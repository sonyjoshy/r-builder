import apiService from "../api/apiService";

// saveResumeAPI -Called by userInputs component when finish button clicked

export const saveResumeAPI = async(resumeDetails)=>{
    return await apiService('POST','/resumes',resumeDetails)
}
// getResumeAPI - Called by view component when view component loaded
export const getResumeAPI= async(resumeId)=>{
    return await apiService('GET',`/resumes/${resumeId}`,{})
}
// getAllResumeAPI - Called by all resumes component when component loaded
export const getAllResumeAPI= async()=>{
    return await apiService('GET',`/resumes`,{})
}
// seleteResumeAPI - Called by all resumes component when component when delete button clicked 
export const deleteResumeAPI= async(resumeId)=>{
    return await apiService('DELETE',`/resumes/${resumeId}`,{})
}
// editResumeAPI - Called by edit component when update button clicked
export const editResumeAPI=async(resumeId,resumeDetails)=>{
    return await apiService('PUT',`/resumes/${resumeId}`,resumeDetails)
}
// downloadResumeAPI - Called by view component when download button clicked
export const downloadResumeAPI=async(resumeDetails)=>{
    return await apiService('POST',`/downloads`,resumeDetails)
}
// getAllDownloadResumeAPI - Called by all downloads component when component loaded
export const getAllDownloadResumeAPI=async()=>{
    return await apiService('GET',`/downloads`,{})
}