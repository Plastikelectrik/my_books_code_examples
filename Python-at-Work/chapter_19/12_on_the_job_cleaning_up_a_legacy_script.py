import csv,os,sys
def proc(f,t,x=False):
  r=[]
  for l in csv.reader(open(f)):
    if l[0]=='id':continue
    if float(l[2])>t:
      if x==True:r.append([l[0],l[1],float(l[2])*1.2])
      else:r.append([l[0],l[1],float(l[2])])
  return r
