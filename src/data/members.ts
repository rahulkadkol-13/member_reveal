export type Division = 'technical' | 'non-technical';

export interface Member {
  id: string;
  name: string;
  initials: string;
  role: string;
  division: Division;
  department: string;
  year: string;
}

export const members: Member[] = [
  { id: 't-1', name: 'Manya S', initials: 'MS', role: 'Technical', division: 'technical', department: 'CSE', year: '1' },
  { id: 't-2', name: 'Insha Fatima', initials: 'IF', role: 'Technical', division: 'technical', department: 'CSE', year: '1' },
  { id: 't-3', name: 'Ifath Hafeez', initials: 'IH', role: 'Technical', division: 'technical', department: 'CSE', year: '1' },
  { id: 't-4', name: 'Stavya', initials: 'S', role: 'Technical', division: 'technical', department: 'CSE', year: '1' },
  { id: 't-5', name: 'Anushka Gupta', initials: 'AG', role: 'Technical', division: 'technical', department: 'CSE', year: '1' },
  { id: 't-6', name: 'Tanmay Patel', initials: 'TP', role: 'Technical', division: 'technical', department: 'AIML', year: '1' },
  { id: 't-7', name: 'Sowmya S S', initials: 'SSS', role: 'Technical', division: 'technical', department: 'CSE', year: '1' },
  { id: 't-8', name: 'Harsh Bhimashankar', initials: 'HB', role: 'Technical', division: 'technical', department: 'CSDS', year: '1' },
  { id: 't-9', name: 'Vikas M', initials: 'VM', role: 'Technical', division: 'technical', department: 'AIML', year: '1' },
  { id: 't-10', name: 'Sanjana j', initials: 'SJ', role: 'Technical', division: 'technical', department: 'CSDS', year: '2' },
  { id: 't-11', name: 'Ananya Venugopal', initials: 'AV', role: 'Technical', division: 'technical', department: 'ISE', year: '2' },
  { id: 't-12', name: 'Mithul N', initials: 'MN', role: 'Technical', division: 'technical', department: 'CSDS', year: '2' },
  { id: 't-13', name: 'Nethraj T M', initials: 'NTM', role: 'Technical', division: 'technical', department: 'CSDS', year: '2' },
  { id: 't-14', name: 'Dhanraj VL', initials: 'DV', role: 'Technical', division: 'technical', department: 'CSDS', year: '2' },
  { id: 't-15', name: 'Manoj S', initials: 'MS', role: 'Technical', division: 'technical', department: 'CSDS', year: '2' },
  { id: 't-16', name: 'Yashaswini S', initials: 'YS', role: 'Technical', division: 'technical', department: 'CSDS', year: '2' },
  { id: 't-17', name: 'Sarthik Pnade', initials: 'SP', role: 'Technical', division: 'technical', department: 'AIML', year: '1' },
  { id: 't-18', name: 'Sumith', initials: 'S', role: 'Technical', division: 'technical', department: 'AIML', year: '1' },
  { id: 't-19', name: 'Vibhave shetty', initials: 'VS', role: 'Technical', division: 'technical', department: 'AIML', year: '1' },
  { id: 't-20', name: 'Pranjal', initials: 'P', role: 'Technical', division: 'technical', department: 'CSE', year: '1' },
  { id: 't-21', name: 'Kushi N Aradhya', initials: 'KNA', role: 'Technical', division: 'technical', department: 'CSE', year: '1' },
  { id: 't-22', name: 'Sumaiya Ahmed', initials: 'SA', role: 'Technical', division: 'technical', department: 'CSE', year: '1' },
  { id: 't-23', name: 'Rupesh', initials: 'R', role: 'Technical', division: 'technical', department: 'CSE', year: '1' },
  { id: 't-24', name: 'J gandharva kumar shetty', initials: 'JGKS', role: 'Technical', division: 'technical', department: 'CSE', year: '1' },
  { id: 't-25', name: 'Manoj', initials: 'M', role: 'Technical', division: 'technical', department: 'CSE', year: '1' },
  { id: 't-26', name: 'Kushar', initials: 'K', role: 'Technical', division: 'technical', department: 'AIML', year: '1' },
  { id: 't-27', name: 'Piyush', initials: 'P', role: 'Technical', division: 'technical', department: 'ECE', year: '1' },
  { id: 't-28', name: 'Jhanvi sheth', initials: 'JS', role: 'Technical', division: 'technical', department: 'CSDS', year: '1' },
  { id: 't-29', name: 'Tiham', initials: 'T', role: 'Technical', division: 'technical', department: 'CSE', year: '1' },
  { id: 't-30', name: 'Kushal P Challa', initials: 'KPC', role: 'Technical', division: 'technical', department: 'CSE', year: '1' },
  { id: 't-31', name: 'Joy princey', initials: 'JP', role: 'Technical', division: 'technical', department: 'CSDS', year: '2' },
  { id: 't-32', name: 'Raghav S Jamdade', initials: 'RSJ', role: 'Technical', division: 'technical', department: 'ECE', year: '1' },
  { id: 't-33', name: 'Sanjana C P', initials: 'SCP', role: 'Technical', division: 'technical', department: 'CSDS', year: '2' },
  

  { id: 'nt-1', name: 'Veeksha V S', initials: 'VVS', role: 'Non Technical', division: 'non-technical', department: 'CSE', year: '1' },
  { id: 'nt-2', name: 'Varshith R', initials: 'VR', role: 'Non Technical', division: 'non-technical', department: 'CSDS', year: '2' },
  { id: 'nt-3', name: 'Vinayak', initials: 'V', role: 'Non Technical', division: 'non-technical', department: 'AIML', year: '1' },
  { id: 'nt-4', name: 'Mohammed Faheem', initials: 'MF', role: 'Non Technical', division: 'non-technical', department: 'AIML', year: '1' },
  { id: 'nt-5', name: 'Yograj B A', initials: 'YBA', role: 'Non Technical', division: 'non-technical', department: 'AIML', year: '1' },
  { id: 'nt-6', name: 'Swapnil Gupta', initials: 'SG', role: 'Non Technical', division: 'non-technical', department: '', year: '' },
  { id: 'nt-7', name: 'Rameez Afaqli', initials: 'RA', role: 'Non Technical', division: 'non-technical', department: 'CSE', year: '1' },
  { id: 'nt-8', name: 'sanskriti', initials: 'S', role: 'Non Technical', division: 'non-technical', department: 'ISE', year: '1' },
  { id: 'nt-9', name: 'Govinda', initials: 'G', role: 'Non Technical', division: 'non-technical', department: 'AIML', year: '1' },
  { id: 'nt-10', name: 'Manisha', initials: 'M', role: 'Non Technical', division: 'non-technical', department: 'CSE', year: '1' },
  { id: 'nt-11', name: 'Poomani kandan G', initials: 'PKG', role: 'Non Technical', division: 'non-technical', department: 'AIML', year: '1' },
  { id: 'nt-12', name: 'Shashwath S', initials: 'SS', role: 'Non Technical', division: 'non-technical', department: 'CSDS', year: '2' },
  { id: 'nt-13', name: 'Akshatha B', initials: 'AB', role: 'Non Technical', division: 'non-technical', department: 'CSDS', year: '2' },
  { id: 'nt-14', name: 'Sushma S Palled', initials: 'SSP', role: 'Non Technical', division: 'non-technical', department: 'CSDS', year: '2' },
  { id: 'nt-15', name: 'LAVANYA GOWRI S', initials: 'LGS', role: 'Non Technical', division: 'non-technical', department: 'CSDS', year: '2' },
  { id: 'nt-16', name: 'Chitta Thanusha', initials: 'CT', role: 'Non Technical', division: 'non-technical', department: 'CSDS', year: '2' },
  { id: 'nt-17', name: 'Rohith', initials: 'R', role: 'Non Technical', division: 'non-technical', department: 'AIML', year: '1' },
  { id: 'nt-18', name: 'Abdul', initials: 'A', role: 'Non Technical', division: 'non-technical', department: 'ECE', year: '1' },
  { id: 'nt-19', name: 'Akshaya', initials: 'A', role: 'Non Technical', division: 'non-technical', department: 'AIML', year: '1' },
  { id: 'nt-20', name: 'Manohar', initials: 'M', role: 'Non Technical', division: 'non-technical', department: 'ISE', year: '2nd' },
  { id: 'nt-21', name: 'Haridev S Prabha', initials: 'HSP', role: 'Non Technical', division: 'non-technical', department: 'ECE', year: '1st' },
  { id: 'nt-22', name: 'Mohammed Aniq Reyhaan', initials: 'MAR', role: 'Non Technical', division: 'non-technical', department: 'ECE', year: '1st' },
  { id: 'nt-23', name: 'Shreyas R', initials: 'SR', role: 'Non Technical', division: 'non-technical', department: 'CSDS', year: '2nd' },
  { id: 'nt-24', name: 'Kishor', initials: 'K', role: 'Non Technical', division: 'non-technical', department: 'CSDS', year: '2nd' },
  { id: 'nt-25', name: 'Cheluva', initials: 'C', role: 'Non Technical', division: 'non-technical', department: 'ISE', year: '2nd' },
  { id: 'nt-26', name: 'Selfesta', initials: 'S', role: 'Non Technical', division: 'non-technical', department: 'CSDS', year: '1st' },
  { id: 'nt-27', name: 'rohith', initials: 'R', role: 'Non Technical', division: 'non-technical', department: 'AIML', year: '1' },
  { id: 'nt-28', name: 'Soumya s s', initials: 'SSS', role: 'Non Technical', division: 'non-technical', department: 'CSE', year: '1' },
];
