import React, { createContext, useContext, useState, useCallback } from 'react';
import { registerEnquiry, isDuplicateSubmission } from '../services/leadService';

const LeadContext = createContext(null);

export const LeadProvider = ({ children }) => {
  const [recentEnquiries, setRecentEnquiries] = useState([]);

  const checkDuplicate = useCallback(
    (leadData) => {
      return isDuplicateSubmission(leadData, recentEnquiries);
    },
    [recentEnquiries]
  );

  const addLead = useCallback((leadData) => {
    const newLead = registerEnquiry(leadData);
    setRecentEnquiries((prev) => [newLead, ...prev]);
    return newLead;
  }, []);

  return (
    <LeadContext.Provider
      value={{
        addLead,
        checkDuplicate,
      }}
    >
      {children}
    </LeadContext.Provider>
  );
};

export const useLeadContext = () => {
  const context = useContext(LeadContext);
  if (!context) {
    throw new Error('useLeadContext must be used within a LeadProvider');
  }
  return context;
};

export default LeadContext;
