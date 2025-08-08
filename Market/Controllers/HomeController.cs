using System;
using System.Collections.Generic;
using System.Data.Entity;
using System.Globalization;
using System.IO;
using System.Linq;
using System.Net.Http;
using System.Net.Http.Headers;
using System.Reflection;
using System.Text;
using System.Threading;
using System.Threading.Tasks;
using System.Web.Mvc;
using System.Web.Security;
using Google.Analytics.Data.V1Beta;
using Google.Apis.Auth.OAuth2;
using Market.Models;
using MoreLinq;
using Newtonsoft.Json;


namespace Market.Controllers
{
    public class HomeController : Controller
    {
    	private Mdata context = new Mdata();

    	public ActionResult Index()
    	{
    		return View();
    	}

    	public ActionResult ComingSoon()
    	{
    		return View();
    	}

    	public ActionResult soonevents()
    	{
    		try
    		{
    			var soon = (from x in context.tbl_ComingSoon
    				where x.ComingDateTime > DateTime.Now
    				orderby x.ComingDateTime
    				select new { x.pkID, x.ComingDateTime, x.ComingImage, x.SCode }).ToList();
    			return Json(new
    			{
    				prod = soon,
    				stat = true
    			}, JsonRequestBehavior.AllowGet);
    		}
    		catch (Exception ex)
    		{
    			return Json(new
    			{
    				prod = ex.Message,
    				stat = false
    			}, JsonRequestBehavior.AllowGet);
    		}
    	}

    	public ActionResult getcat()
    	{
    		string lang = dl();
    		var cat = (from x in context.View_CategoryLanguage
    			where x.lang == lang
    			select new { x.pkID, x.Categories, x.ImagePath }).ToList();
    		return Json(cat, JsonRequestBehavior.AllowGet);
    	}

    	public ActionResult getsubcats(int idd)
    	{
    		List<tbl_SubCategory> hashsubs = context.tbl_SubCategory.Where((tbl_SubCategory x) => x.fkCategory == idd).ToList();
    		foreach (tbl_SubCategory hashid in hashsubs)
    		{
    			byte[] rrow = Encoding.UTF8.GetBytes(hashid.pkID.ToString());
    			string encryptedrowID = Convert.ToBase64String(MachineKey.Protect(rrow, "rtesting"));
    			hashid.hashed = encryptedrowID;
    		}
    		context.SaveChanges();
    		var subcat = (from x in context.tbl_SubCategory
    			where x.fkCategory == idd
    			select new { x.pkID, x.subCategories, x.imgpath, x.hashed, x.UCode }).ToList();
    		return Json(subcat, JsonRequestBehavior.AllowGet);
    	}

    	public ActionResult Products()
    	{
    		return View();
    	}

    	public ActionResult getprods(string ls)
    	{
    		try
    		{
    			string s = ls.Trim().Replace(" ", "+");
    			if (s.Length % 4 > 0)
    			{
    				s = s.PadRight(s.Length + 4 - s.Length % 4, '=');
    			}
    			byte[] bytes = Convert.FromBase64String(s);
    			byte[] output = MachineKey.Unprotect(bytes, "rtesting");
    			string result = Encoding.UTF8.GetString(output);
    			int ils = int.Parse(result);
    			List<tbl_Products> hashprod = context.tbl_Products.Where((tbl_Products x) => x.fkSubCat == ils).ToList();
    			foreach (tbl_Products hashid in hashprod)
    			{
    				byte[] enpr = Encoding.UTF8.GetBytes(hashid.UniqCode.ToString());
    				string encryptedenpr = Convert.ToBase64String(MachineKey.Protect(enpr, "prod"));
    				hashid.ProdHashedID = encryptedenpr;
    			}
    			context.SaveChanges();
    			var prods = (from x in context.View_Prod
    				where x.fkSubCat == ils
    				select new
    				{
    					x.ProductpkID, x.Name, x.MainImage, x.Price, x.Brand, x.Color, x.UniqCode, x.ProdHashedID, x.subCategories, x.Categories,
    					x.Quantity, x.Sold
    				} into x
    				orderby x.Quantity descending
    				select x).ToList();
    			return Json(new
    			{
    				stat = true,
    				prods = prods
    			}, JsonRequestBehavior.AllowGet);
    		}
    		catch (Exception ex)
    		{
    			return Json(new
    			{
    				stat = false,
    				prods = ex.Message
    			}, JsonRequestBehavior.AllowGet);
    		}
    	}

    	public ActionResult catslist()
    	{
    		string lang = dl();
    		var cats = (from x in context.View_CategoryLanguage
    			where x.lang == lang
    			select new { x.pkID, x.Categories }).ToList();
    		return Json(cats, JsonRequestBehavior.AllowGet);
    	}

    	public ActionResult subcatlist(int id)
    	{
    		List<tbl_SubCategory> lihash = context.tbl_SubCategory.Where((tbl_SubCategory x) => x.fkCategory == id).ToList();
    		foreach (tbl_SubCategory hashid in lihash)
    		{
    			byte[] rrow = Encoding.UTF8.GetBytes(hashid.pkID.ToString());
    			string encryptedrowID = Convert.ToBase64String(MachineKey.Protect(rrow, "rtesting"));
    			hashid.hashed = encryptedrowID;
    		}
    		context.SaveChanges();
    		var p = (from x in context.tbl_SubCategory
    			where x.fkCategory == id
    			select new { x.pkID, x.subCategories, x.fkCategory, x.hashed, x.UCode }).ToList();
    		return Json(p, JsonRequestBehavior.AllowGet);
    	}

    	public ActionResult PDetails()
    	{
    		return View();
    	}

    	public ActionResult Prod(string send)
    	{
    		try
    		{
    			string sa = send.Trim().Replace(" ", "+");
    			if (sa.Length % 4 > 0)
    			{
    				sa = sa.PadRight(sa.Length + 4 - sa.Length % 4, '=');
    			}
    			byte[] enbytes = Convert.FromBase64String(sa);
    			byte[] enoutput = MachineKey.Unprotect(enbytes, "prod");
    			int results = int.Parse(Encoding.UTF8.GetString(enoutput));
    			View_Prod hashidview = context.View_Prod.Where((View_Prod x) => x.UniqCode == (int?)results).Single();
    			tbl_SubCategory hashid = context.tbl_SubCategory.Where((tbl_SubCategory x) => x.subCategories == hashidview.subCategories).Single();
    			byte[] rrow = Encoding.UTF8.GetBytes(hashid.pkID.ToString());
    			string encryptedrowID = Convert.ToBase64String(MachineKey.Protect(rrow, "rtesting"));
    			hashid.hashed = encryptedrowID;
    			context.SaveChanges();
    			var prod = (from x in context.View_Prod
    				where x.UniqCode == (int?)results
    				select new
    				{
    					x.MainImage, x.ProductpkID, x.Name, x.Price, x.ProdHashedID, x.BriefSpecs, x.Description, x.Specs, x.UniqCode, x.Color,
    					x.Quantity, x.Categories, x.subCategories, x.hashed, x.fkCategory, x.UCode
    				}).ToList();
    			return Json(new
    			{
    				prod = prod[0],
    				stat = true
    			}, JsonRequestBehavior.AllowGet);
    		}
    		catch (Exception ex)
    		{
    			return Json(new
    			{
    				prod = ex.Message,
    				stat = false
    			}, JsonRequestBehavior.AllowGet);
    		}
    	}

    	public ActionResult discountProd(string send)
    	{
    		try
    		{
    			string sa = send.Trim().Replace(" ", "+");
    			if (sa.Length % 4 > 0)
    			{
    				sa = sa.PadRight(sa.Length + 4 - sa.Length % 4, '=');
    			}
    			byte[] enbytes = Convert.FromBase64String(sa);
    			byte[] enoutput = MachineKey.Unprotect(enbytes, "proddisc");
    			int results = int.Parse(Encoding.UTF8.GetString(enoutput));
    			var prod = (from x in context.View_Discount
    				where x.ProdUniCode == (int?)results && x.EndDateTime > DateTime.Now
    				select new
    				{
    					x.ProductImage, x.DiscountpkID, x.Name, x.MainPrice, x.LowerPrice, x.discHashed, x.shortSpecs, x.ProdDesc, x.AllSpecs, x.ProdUniCode,
    					x.ProdColor, x.DiscQuantity, x.subCategories, x.fkSubCategory, x.fkEvent, x.EHashed, x.Titlee, x.hashed, x.UCode
    				}).ToList();
    			return Json(new
    			{
    				prod = prod[0],
    				stat = true
    			}, JsonRequestBehavior.AllowGet);
    		}
    		catch (Exception ex)
    		{
    			return Json(new
    			{
    				prod = ex.Message,
    				stat = false
    			}, JsonRequestBehavior.AllowGet);
    		}
    	}

    	public ActionResult OffProd(string send)
    	{
    		try
    		{
    			string sa = send.Trim().Replace(" ", "+");
    			if (sa.Length % 4 > 0)
    			{
    				sa = sa.PadRight(sa.Length + 4 - sa.Length % 4, '=');
    			}
    			byte[] enbytes = Convert.FromBase64String(sa);
    			byte[] enoutput = MachineKey.Unprotect(enbytes, "offprods");
    			int results = int.Parse(Encoding.UTF8.GetString(enoutput));
    			var prod = (from x in context.View_OffProd
    				where x.OffProdCode == (int?)results && (x.OffEndTime > DateTime.Now || x.OffEndTime == null)
    				select new
    				{
    					x.OffProdImage, x.OffpkID, x.OffName, x.OffMainPrice, x.OffLowerPrice, x.OffSecHashed, x.OffShortSpec, x.OffDesc, x.OffAllSpec, x.OffProdCode,
    					x.OffProdColor, x.OffQuantity, x.OffProdHashed, x.hashed, x.subCategories, x.fkCategory
    				}).ToList();
    			return Json(new
    			{
    				prod = prod[0],
    				stat = true
    			}, JsonRequestBehavior.AllowGet);
    		}
    		catch (Exception ex)
    		{
    			return Json(new
    			{
    				prod = ex.Message,
    				stat = false
    			}, JsonRequestBehavior.AllowGet);
    		}
    	}

    	public ActionResult similarprods(string send)
    	{
    		try
    		{
    			string sa = send.Trim().Replace(" ", "+");
    			if (sa.Length % 4 > 0)
    			{
    				sa = sa.PadRight(sa.Length + 4 - sa.Length % 4, '=');
    			}
    			byte[] enbytes = Convert.FromBase64String(sa);
    			byte[] enoutput = MachineKey.Unprotect(enbytes, "prod");
    			int results = int.Parse(Encoding.UTF8.GetString(enoutput));
    			tbl_Products compare = context.tbl_Products.Where((tbl_Products x) => x.UniqCode == (int?)results).SingleOrDefault();
    			List<tbl_Products> prodhash = context.tbl_Products.Where((tbl_Products x) => x.fkSubCat == compare.fkSubCat).ToList();
    			foreach (tbl_Products hashid in prodhash)
    			{
    				byte[] enpr = Encoding.UTF8.GetBytes(hashid.UniqCode.ToString());
    				string encryptedenpr = Convert.ToBase64String(MachineKey.Protect(enpr, "prod"));
    				hashid.ProdHashedID = encryptedenpr;
    			}
    			context.SaveChanges();
    			var prod = (from x in context.View_Prod
    				where x.fkSubCat == compare.fkSubCat && x.Quantity > 0 && x.UniqCode != compare.UniqCode
    				select new
    				{
    					x.ProductpkID, x.Name, x.ProdHashedID, x.UniqCode, x.Brand, x.Color, x.MainImage, x.Price, x.Quantity, x.Sold,
    					x.subCategories
    				} into x
    				orderby x.Quantity descending
    				select x).Take(6).ToList();
    			return Json(new
    			{
    				prods = prod,
    				stat = true
    			}, JsonRequestBehavior.AllowGet);
    		}
    		catch (Exception ex)
    		{
    			return Json(new
    			{
    				prod = ex.Message,
    				stat = false
    			}, JsonRequestBehavior.AllowGet);
    		}
    	}

    	public ActionResult similardiscount(string send)
    	{
    		try
    		{
    			string sa = send.Trim().Replace(" ", "+");
    			if (sa.Length % 4 > 0)
    			{
    				sa = sa.PadRight(sa.Length + 4 - sa.Length % 4, '=');
    			}
    			byte[] enbytes = Convert.FromBase64String(sa);
    			byte[] enoutput = MachineKey.Unprotect(enbytes, "proddisc");
    			int results = int.Parse(Encoding.UTF8.GetString(enoutput));
    			tbl_Discount compare = context.tbl_Discount.Where((tbl_Discount x) => x.ProdUniCode == (int?)results).SingleOrDefault();
    			List<tbl_Discount> prodhash = context.tbl_Discount.Where((tbl_Discount x) => x.fkSubCategory == compare.fkSubCategory).ToList();
    			foreach (tbl_Discount hashid in prodhash)
    			{
    				byte[] enpr = Encoding.UTF8.GetBytes(hashid.ProdUniCode.ToString());
    				string encryptedenpr = Convert.ToBase64String(MachineKey.Protect(enpr, "proddisc"));
    				hashid.discHashed = encryptedenpr;
    			}
    			context.SaveChanges();
    			var prod = (from x in context.View_Discount
    				where x.fkSubCategory == compare.fkSubCategory && x.DiscQuantity > 0 && x.ProdUniCode != compare.ProdUniCode && x.EndDateTime > DateTime.Now
    				select new
    				{
    					x.DiscountpkID, x.Name, x.discHashed, x.ProdUniCode, x.ProdBrand, x.ProdColor, x.ProductImage, x.MainPrice, x.LowerPrice, x.Titlee,
    					x.EndDateTime, x.DiscQuantity, x.DiscountSold, x.subCategories
    				} into x
    				orderby x.DiscQuantity descending
    				select x).Take(6).ToList();
    			return Json(new
    			{
    				prod = prod,
    				stat = true
    			}, JsonRequestBehavior.AllowGet);
    		}
    		catch (Exception ex)
    		{
    			return Json(new
    			{
    				prod = ex.Message,
    				stat = false
    			}, JsonRequestBehavior.AllowGet);
    		}
    	}

    	public ActionResult similaroff(string send)
    	{
    		try
    		{
    			string sa = send.Trim().Replace(" ", "+");
    			if (sa.Length % 4 > 0)
    			{
    				sa = sa.PadRight(sa.Length + 4 - sa.Length % 4, '=');
    			}
    			byte[] enbytes = Convert.FromBase64String(sa);
    			byte[] enoutput = MachineKey.Unprotect(enbytes, "offprods");
    			int results = int.Parse(Encoding.UTF8.GetString(enoutput));
    			tbl_OffProducts compare = context.tbl_OffProducts.Where((tbl_OffProducts x) => x.OffProdCode == (int?)results).SingleOrDefault();
    			List<tbl_OffProducts> hashed = context.tbl_OffProducts.Where((tbl_OffProducts x) => x.OffFKSubCateg == compare.OffFKSubCateg).ToList();
    			foreach (tbl_OffProducts hashid in hashed)
    			{
    				byte[] enpr = Encoding.UTF8.GetBytes(hashid.OffProdCode.ToString());
    				string encryptedenpr = Convert.ToBase64String(MachineKey.Protect(enpr, "offprods"));
    				hashid.OffSecHashed = encryptedenpr;
    			}
    			context.SaveChanges();
    			var prod = (from x in context.View_OffProd
    				where x.OffFKSubCateg == compare.OffFKSubCateg && x.OffQuantity > 0 && x.OffProdCode != compare.OffProdCode && x.OffEndTime > DateTime.Now
    				select new
    				{
    					x.OffpkID, x.OffName, x.OffSecHashed, x.OffProdCode, x.OffProdBrand, x.OffProdColor, x.OffProdImage, x.OffMainPrice, x.OffLowerPrice, x.OffEndTime,
    					x.OffQuantity, x.OffSold, x.subCategories
    				} into x
    				orderby x.OffQuantity descending
    				select x).Take(6).ToList();
    			return Json(new
    			{
    				prod = prod,
    				stat = true
    			}, JsonRequestBehavior.AllowGet);
    		}
    		catch (Exception ex)
    		{
    			return Json(new
    			{
    				prod = ex.Message,
    				stat = false
    			}, JsonRequestBehavior.AllowGet);
    		}
    	}

    	public ActionResult getevents()
    	{
    		List<tbl_Events> eventshash = context.tbl_Events.ToList();
    		foreach (tbl_Events hashid in eventshash)
    		{
    			byte[] rrow = Encoding.UTF8.GetBytes(hashid.pkID.ToString());
    			string encryptedrowID = Convert.ToBase64String(MachineKey.Protect(rrow, "events"));
    			hashid.EHashed = encryptedrowID;
    		}
    		context.SaveChanges();
    		var events = context.tbl_Events.Select((tbl_Events x) => new { x.pkID, x.Titlee, x.Imagee, x.subTitle, x.Announcement, x.EHashed }).ToList();
    		return Json(events, JsonRequestBehavior.AllowGet);
    	}

    	public ActionResult getdiscount(string hash)
    	{
    		try
    		{
    			string sa = hash.Trim().Replace(" ", "+");
    			if (sa.Length % 4 > 0)
    			{
    				sa = sa.PadRight(sa.Length + 4 - sa.Length % 4, '=');
    			}
    			byte[] enbytes = Convert.FromBase64String(sa);
    			byte[] enoutput = MachineKey.Unprotect(enbytes, "events");
    			int results = int.Parse(Encoding.UTF8.GetString(enoutput));
    			List<tbl_Discount> tohash = context.tbl_Discount.Where((tbl_Discount x) => x.fkEvent == results).ToList();
    			foreach (tbl_Discount hashid in tohash)
    			{
    				byte[] rrow = Encoding.UTF8.GetBytes(hashid.ProdUniCode.ToString());
    				string encryptedrowID = Convert.ToBase64String(MachineKey.Protect(rrow, "proddisc"));
    				hashid.discHashed = encryptedrowID;
    			}
    			context.SaveChanges();
    			var offprods = (from x in context.View_Discount
    				where x.fkEvent == results && x.EndDateTime > DateTime.Now
    				select new
    				{
    					x.DiscountpkID, x.Name, x.discHashed, x.ProdUniCode, x.ProdBrand, x.ProdColor, x.ProductImage, x.MainPrice, x.LowerPrice, x.Titlee,
    					x.EndDateTime, x.DiscQuantity, x.DiscountSold, x.subCategories
    				} into x
    				orderby x.DiscQuantity descending
    				select x).ToList();
    			return Json(new
    			{
    				prod = offprods,
    				stat = true
    			}, JsonRequestBehavior.AllowGet);
    		}
    		catch (Exception ex)
    		{
    			return Json(new
    			{
    				prod = ex.Message,
    				stat = false
    			}, JsonRequestBehavior.AllowGet);
    		}
    	}

    	public ActionResult allproducts()
    	{
    		string[] arr1 = context.tbl_Products.Select((tbl_Products x) => x.Name).ToArray();
    		string[] arr2 = context.tbl_Discount.Select((tbl_Discount x) => x.Name).ToArray();
    		string[] arr3 = context.tbl_OffProducts.Select((tbl_OffProducts x) => x.OffName).ToArray();
    		string[] merge = arr2.Concat(arr3).ToArray();
    		string[] all = merge.Concat(arr1).ToArray();
    		return Json(new
    		{
    			disc = merge,
    			all = all,
    			events = arr2
    		}, JsonRequestBehavior.AllowGet);
    	}

    	public ActionResult deal()
    	{
    		List<tbl_OffProducts> offhash = context.tbl_OffProducts.ToList();
    		foreach (tbl_OffProducts hashid in offhash)
    		{
    			byte[] rrow = Encoding.UTF8.GetBytes(hashid.OffFKSubCateg.ToString());
    			string encryptedrowID = Convert.ToBase64String(MachineKey.Protect(rrow, "off"));
    			hashid.OffProdHashed = encryptedrowID;
    		}
    		context.SaveChanges();
    		var offdeal = (from x in context.View_OffProd
    			where x.OffQuantity > 0 && (x.OffEndTime > DateTime.Now || x.OffEndTime == null)
    			select new
    			{
    				x.OffpkID, x.OffName, x.OffProdImage, x.OffProdBrand, x.OffProdColor, x.OffProdCode, x.OffProdHashed, x.OffQuantity, x.OffSold, x.OffEndTime,
    				x.OffMainPrice, x.OffLowerPrice, x.fkCategory
    			}).DistinctBy(x => x.fkCategory).Take(4).ToList();
    		return Json(offdeal, JsonRequestBehavior.AllowGet);
    	}

    	public ActionResult getoffprods(string hash)
    	{
    		try
    		{
    			string sa = hash.Trim().Replace(" ", "+");
    			if (sa.Length % 4 > 0)
    			{
    				sa = sa.PadRight(sa.Length + 4 - sa.Length % 4, '=');
    			}
    			byte[] enbytes = Convert.FromBase64String(sa);
    			byte[] enoutput = MachineKey.Unprotect(enbytes, "off");
    			int results = int.Parse(Encoding.UTF8.GetString(enoutput));
    			List<tbl_OffProducts> same = context.tbl_OffProducts.Where((tbl_OffProducts x) => x.OffFKSubCateg == results).ToList();
    			foreach (tbl_OffProducts hashid in same)
    			{
    				byte[] enpr = Encoding.UTF8.GetBytes(hashid.OffProdCode.ToString());
    				string encryptedenpr = Convert.ToBase64String(MachineKey.Protect(enpr, "offprods"));
    				hashid.OffSecHashed = encryptedenpr;
    			}
    			context.SaveChanges();
    			var sameoff = (from x in context.View_OffProd
    				where x.OffFKSubCateg == results && (x.OffEndTime > DateTime.Now || x.OffEndTime == null)
    				select new
    				{
    					x.OffSecHashed, x.Categories, x.subCategories, x.OffpkID, x.OffName, x.OffEndTime, x.OffLowerPrice, x.OffMainPrice, x.OffProdBrand, x.OffProdCode,
    					x.OffProdColor, x.OffProdImage, x.OffQuantity, x.OffSold
    				} into x
    				orderby x.OffQuantity descending
    				select x).ToList();
    			return Json(new
    			{
    				stat = true,
    				prod = sameoff
    			}, JsonRequestBehavior.AllowGet);
    		}
    		catch (Exception ex)
    		{
    			return Json(new
    			{
    				stat = false,
    				prod = ex.Message
    			}, JsonRequestBehavior.AllowGet);
    		}
    	}

    	public ActionResult offprodslist(string hash)
    	{
    		try
    		{
    			string s = hash.Trim().Replace(" ", "+");
    			if (s.Length % 4 > 0)
    			{
    				s = s.PadRight(s.Length + 4 - s.Length % 4, '=');
    			}
    			byte[] bytes = Convert.FromBase64String(s);
    			byte[] output = MachineKey.Unprotect(bytes, "rtesting");
    			string result = Encoding.UTF8.GetString(output);
    			int ils = int.Parse(result);
    			List<tbl_OffProducts> hashprod = context.tbl_OffProducts.Where((tbl_OffProducts x) => x.OffFKSubCateg == ils).ToList();
    			foreach (tbl_OffProducts hashid in hashprod)
    			{
    				byte[] enpr = Encoding.UTF8.GetBytes(hashid.OffProdCode.ToString());
    				string encryptedenpr = Convert.ToBase64String(MachineKey.Protect(enpr, "offprods"));
    				hashid.OffSecHashed = encryptedenpr;
    			}
    			context.SaveChanges();
    			var sameoffprods = (from x in context.View_OffProd
    				where x.OffFKSubCateg == ils && (x.OffEndTime > DateTime.Now || x.OffEndTime == null)
    				select new
    				{
    					x.OffSecHashed, x.Categories, x.subCategories, x.OffpkID, x.OffName, x.OffEndTime, x.OffLowerPrice, x.OffMainPrice, x.OffProdBrand, x.OffProdCode,
    					x.OffProdColor, x.OffProdImage, x.OffQuantity, x.OffSold
    				} into x
    				orderby x.OffQuantity descending
    				select x).ToList();
    			return Json(new
    			{
    				stat = true,
    				prod = sameoffprods
    			}, JsonRequestBehavior.AllowGet);
    		}
    		catch (Exception ex)
    		{
    			return Json(new
    			{
    				stat = false,
    				prod = ex.Message
    			}, JsonRequestBehavior.AllowGet);
    		}
    	}

    	public ActionResult getdisclist(string hash, int des)
    	{
    		try
    		{
    			string s = hash.Trim().Replace(" ", "+");
    			if (s.Length % 4 > 0)
    			{
    				s = s.PadRight(s.Length + 4 - s.Length % 4, '=');
    			}
    			byte[] bytes = Convert.FromBase64String(s);
    			byte[] output = MachineKey.Unprotect(bytes, "rtesting");
    			string result = Encoding.UTF8.GetString(output);
    			int ils = int.Parse(result);
    			List<tbl_Discount> hashprod = context.tbl_Discount.Where((tbl_Discount x) => x.fkSubCategory == ils && x.fkEvent == des).ToList();
    			foreach (tbl_Discount hashid in hashprod)
    			{
    				byte[] enpr = Encoding.UTF8.GetBytes(hashid.ProdUniCode.ToString());
    				string encryptedenpr = Convert.ToBase64String(MachineKey.Protect(enpr, "proddisc"));
    				hashid.discHashed = encryptedenpr;
    			}
    			context.SaveChanges();
    			var samediscprods = (from x in context.View_Discount
    				where x.fkSubCategory == ils && x.fkEvent == des && x.EndDateTime > DateTime.Now
    				select new
    				{
    					x.discHashed, x.Titlee, x.subCategories, x.DiscountpkID, x.Name, x.EndDateTime, x.LowerPrice, x.MainPrice, x.ProdBrand, x.ProdUniCode,
    					x.ProdColor, x.ProductImage, x.DiscQuantity, x.DiscountSold
    				} into x
    				orderby x.DiscQuantity descending
    				select x).ToList();
    			return Json(new
    			{
    				stat = true,
    				prod = samediscprods
    			}, JsonRequestBehavior.AllowGet);
    		}
    		catch (Exception ex)
    		{
    			return Json(new
    			{
    				stat = false,
    				prod = ex.Message
    			}, JsonRequestBehavior.AllowGet);
    		}
    	}

    	public ActionResult searchresult(string ls)
    	{
    		List<object> names = new List<object>();
    		string[] name1 = context.tbl_Products.Select((tbl_Products x) => x.Name).ToArray();
    		string[] name2 = context.tbl_Discount.Select((tbl_Discount x) => x.Name).ToArray();
    		string[] name3 = context.tbl_OffProducts.Select((tbl_OffProducts x) => x.OffName).ToArray();
    		tbl_Products select = context.tbl_Products.Where((tbl_Products x) => x.Name.Contains(ls)).SingleOrDefault();
    		if (select != null)
    		{
    			byte[] rrow = Encoding.UTF8.GetBytes(select.UniqCode.ToString());
    			string encryptedrowID = Convert.ToBase64String(MachineKey.Protect(rrow, "prod"));
    			select.ProdHashedID = encryptedrowID;
    			names.Add(select.pkID);
    			names.Add(select.Name);
    			names.Add(select.UniqCode);
    			names.Add(select.ProdHashedID);
    		}
    		tbl_Discount select2 = context.tbl_Discount.Where((tbl_Discount x) => x.Name.Contains(ls)).SingleOrDefault();
    		if (select2 != null)
    		{
    			byte[] rrow2 = Encoding.UTF8.GetBytes(select2.ProdUniCode.ToString());
    			string encryptedrowID2 = Convert.ToBase64String(MachineKey.Protect(rrow2, "proddisc"));
    			select2.discHashed = encryptedrowID2;
    			names.Add(select2.pkID);
    			names.Add(select2.Name);
    			names.Add(select2.ProdUniCode);
    			names.Add(select2.discHashed);
    		}
    		tbl_OffProducts select3 = context.tbl_OffProducts.Where((tbl_OffProducts x) => x.OffName.Contains(ls)).SingleOrDefault();
    		if (select3 != null)
    		{
    			byte[] rrow3 = Encoding.UTF8.GetBytes(select3.OffProdCode.ToString());
    			string encryptedrowID3 = Convert.ToBase64String(MachineKey.Protect(rrow3, "offprods"));
    			select3.OffSecHashed = encryptedrowID3;
    			names.Add(select3.pkID);
    			names.Add(select3.OffName);
    			names.Add(select3.OffProdCode);
    			names.Add(select3.OffSecHashed);
    		}
    		return Json(names, JsonRequestBehavior.AllowGet);
    	}

    	public ActionResult leasttime()
    	{
    		try
    		{
    			List<tbl_OffProducts> hashprod = (from x in context.tbl_OffProducts
    				where x.OffQuantity > 0 && x.OffEndTime.HasValue && DbFunctions.TruncateTime(x.OffEndTime) == DbFunctions.TruncateTime(DateTime.Now) && x.OffEndTime > DateTime.Now
    				orderby x.OffEndTime
    				select x).Take(6).ToList();
    			foreach (tbl_OffProducts hashid in hashprod)
    			{
    				byte[] enpr = Encoding.UTF8.GetBytes(hashid.OffProdCode.ToString());
    				string encryptedenpr = Convert.ToBase64String(MachineKey.Protect(enpr, "offprods"));
    				hashid.OffSecHashed = encryptedenpr;
    			}
    			context.SaveChanges();
    			List<tbl_Discount> hashprods = (from x in context.tbl_Discount
    				where x.DiscQuantity > 0 && DbFunctions.TruncateTime(x.EndDateTime) == DbFunctions.TruncateTime(DateTime.Now) && x.EndDateTime > DateTime.Now
    				orderby x.EndDateTime
    				select x).Take(6).ToList();
    			foreach (tbl_Discount hashids in hashprods)
    			{
    				byte[] enpr2 = Encoding.UTF8.GetBytes(hashids.ProdUniCode.ToString());
    				string encryptedenpr2 = Convert.ToBase64String(MachineKey.Protect(enpr2, "proddisc"));
    				hashids.discHashed = encryptedenpr2;
    			}
    			context.SaveChanges();
    			var prod = (from x in context.tbl_OffProducts
    				where x.OffQuantity > 0 && DbFunctions.TruncateTime(x.OffEndTime) == DbFunctions.TruncateTime(DateTime.Now) && x.OffEndTime > DateTime.Now
    				orderby x.OffEndTime
    				select new
    				{
    					Date = x.OffEndTime,
    					Code = x.OffProdCode,
    					Brand = x.OffProdBrand,
    					Color = x.OffProdColor,
    					Name = x.OffName,
    					Image = x.OffProdImage,
    					MainPrice = x.OffMainPrice,
    					LowerPrice = x.OffLowerPrice,
    					Hashed = x.OffSecHashed,
    					Sold = x.OffSold,
    					Quantity = x.OffQuantity,
    					ID = x.pkID
    				}).Take(6).ToList();
    			var prods = (from x in context.tbl_Discount
    				where x.DiscQuantity > 0 && DbFunctions.TruncateTime(x.EndDateTime) == DbFunctions.TruncateTime(DateTime.Now) && x.EndDateTime > DateTime.Now
    				orderby x.EndDateTime
    				select new
    				{
    					Date = x.EndDateTime,
    					Code = x.ProdUniCode,
    					Brand = x.ProdBrand,
    					Color = x.ProdColor,
    					Name = x.Name,
    					Image = x.ProductImage,
    					MainPrice = x.MainPrice,
    					LowerPrice = x.LowerPrice,
    					Hashed = x.discHashed,
    					Sold = x.DiscountSold,
    					Quantity = x.DiscQuantity,
    					ID = x.pkID
    				}).Take(6).ToList();
    			List<object> collection = prod.Cast<object>().Concat(prods).ToList();
    			return Json(new
    			{
    				stat = true,
    				prod = collection
    			}, JsonRequestBehavior.AllowGet);
    		}
    		catch (Exception ex)
    		{
    			return Json(new
    			{
    				stat = false,
    				prod = ex.Message
    			}, JsonRequestBehavior.AllowGet);
    		}
    	}

    	public ActionResult highestdisc()
    	{
    		try
    		{
    			List<tbl_OffProducts> hashprod = (from x in context.tbl_OffProducts
    				where x.OffQuantity > 0 && (x.OffEndTime == null || x.OffEndTime > DateTime.Now)
    				orderby (float)(x.OffMainPrice - x.OffLowerPrice) / (float)x.OffMainPrice descending
    				select x).Take(6).ToList();
    			foreach (tbl_OffProducts hashid in hashprod)
    			{
    				byte[] enpr = Encoding.UTF8.GetBytes(hashid.OffProdCode.ToString());
    				string encryptedenpr = Convert.ToBase64String(MachineKey.Protect(enpr, "offprods"));
    				hashid.OffSecHashed = encryptedenpr;
    			}
    			context.SaveChanges();
    			List<tbl_Discount> hashprods = (from x in context.tbl_Discount
    				where x.DiscQuantity > 0 && x.EndDateTime > DateTime.Now
    				orderby (float)(x.MainPrice - x.LowerPrice) / (float)x.MainPrice descending
    				select x).Take(6).ToList();
    			foreach (tbl_Discount hashids in hashprods)
    			{
    				byte[] enpr2 = Encoding.UTF8.GetBytes(hashids.ProdUniCode.ToString());
    				string encryptedenpr2 = Convert.ToBase64String(MachineKey.Protect(enpr2, "proddisc"));
    				hashids.discHashed = encryptedenpr2;
    			}
    			context.SaveChanges();
    			var prod = (from x in context.View_OffProd
    				where x.OffQuantity > 0 && (x.OffEndTime == null || x.OffEndTime > DateTime.Now)
    				orderby (float)(x.OffMainPrice - x.OffLowerPrice) / (float)x.OffMainPrice descending
    				select new
    				{
    					Date = x.OffEndTime,
    					Code = x.OffProdCode,
    					Brand = x.OffProdBrand,
    					Color = x.OffProdColor,
    					Name = x.OffName,
    					Image = x.OffProdImage,
    					MainPrice = x.OffMainPrice,
    					LowerPrice = x.OffLowerPrice,
    					Hashed = x.OffSecHashed,
    					Sold = x.OffSold,
    					Quantity = x.OffQuantity,
    					ID = x.OffpkID,
    					Category = x.Categories,
    					SubCategory = x.subCategories
    				}).Take(6).ToList();
    			var prods = (from x in context.View_Discount
    				where x.DiscQuantity > 0 && x.EndDateTime > DateTime.Now
    				orderby (float)(x.MainPrice - x.LowerPrice) / (float)x.MainPrice descending
    				select new
    				{
    					Date = x.EndDateTime,
    					Code = x.ProdUniCode,
    					Brand = x.ProdBrand,
    					Color = x.ProdColor,
    					Name = x.Name,
    					Image = x.ProductImage,
    					MainPrice = x.MainPrice,
    					LowerPrice = x.LowerPrice,
    					Hashed = x.discHashed,
    					Sold = x.DiscountSold,
    					Quantity = x.DiscQuantity,
    					ID = x.DiscountpkID,
    					Category = x.Categories,
    					SubCategory = x.subCategories
    				}).Take(6).ToList();
    			var distinctprod = (from x in (from x in context.View_OffProd
    					where x.OffQuantity > 0 && (x.OffEndTime == null || x.OffEndTime > DateTime.Now)
    					orderby (float)(x.OffMainPrice - x.OffLowerPrice) / (float)x.OffMainPrice descending
    					select x).DistinctBy((View_OffProd x) => x.Categories)
    				select new
    				{
    					Date = x.OffEndTime,
    					Code = x.OffProdCode,
    					Brand = x.OffProdBrand,
    					Color = x.OffProdColor,
    					Name = x.OffName,
    					Image = x.OffProdImage,
    					MainPrice = x.OffMainPrice,
    					LowerPrice = x.OffLowerPrice,
    					Hashed = x.OffSecHashed,
    					Sold = x.OffSold,
    					Quantity = x.OffQuantity,
    					ID = x.OffpkID,
    					Category = x.Categories,
    					SubCategory = x.subCategories,
    					MainImage = x.ImagePath
    				}).Take(6).ToList();
    			var distinctprods = (from x in (from x in context.View_Discount
    					where x.DiscQuantity > 0 && x.EndDateTime > DateTime.Now
    					orderby (float)(x.MainPrice - x.LowerPrice) / (float)x.MainPrice descending
    					select x).DistinctBy((View_Discount x) => x.Categories)
    				select new
    				{
    					Date = x.EndDateTime,
    					Code = x.ProdUniCode,
    					Brand = x.ProdBrand,
    					Color = x.ProdColor,
    					Name = x.Name,
    					Image = x.ProductImage,
    					MainPrice = x.MainPrice,
    					LowerPrice = x.LowerPrice,
    					Hashed = x.discHashed,
    					Sold = x.DiscountSold,
    					Quantity = x.DiscQuantity,
    					ID = x.DiscountpkID,
    					Category = x.Categories,
    					SubCategory = x.subCategories,
    					MainImage = x.ImagePath
    				}).Take(6).ToList();
    			List<object> collect = new List<object>();
    			foreach (var d in distinctprod)
    			{
    				foreach (var e in distinctprods)
    				{
    					if (d.Category == e.Category)
    					{
    						if ((float)(d.MainPrice - d.LowerPrice) / (float)d.MainPrice > (float)(e.MainPrice - e.LowerPrice) / (float)e.MainPrice)
    						{
    							distinctprods.Remove(e);
    						}
    						else
    						{
    							distinctprod.Remove(d);
    						}
    						break;
    					}
    				}
    			}
    			if (distinctprod.Count > distinctprods.Count)
    			{
    				foreach (var a in distinctprod)
    				{
    					foreach (var b in distinctprods)
    					{
    						if ((float)(a.MainPrice - a.LowerPrice) / (float)a.MainPrice > (float)(b.MainPrice - b.LowerPrice) / (float)b.MainPrice)
    						{
    							if (!collect.Contains(a))
    							{
    								collect.Add(a);
    							}
    							break;
    						}
    						if (!collect.Contains(b))
    						{
    							collect.Add(b);
    						}
    					}
    					if (!collect.Contains(a))
    					{
    						collect.Add(a);
    					}
    				}
    				foreach (var t in distinctprods)
    				{
    					if (!collect.Contains(t))
    					{
    						collect.Add(t);
    					}
    				}
    			}
    			else
    			{
    				foreach (var l in distinctprods)
    				{
    					foreach (var w in distinctprod)
    					{
    						if ((float)(l.MainPrice - l.LowerPrice) / (float)l.MainPrice > (float)(w.MainPrice - w.LowerPrice) / (float)w.MainPrice)
    						{
    							if (!collect.Contains(l))
    							{
    								collect.Add(l);
    							}
    							break;
    						}
    						if (!collect.Contains(w))
    						{
    							collect.Add(w);
    						}
    					}
    					if (!collect.Contains(l))
    					{
    						collect.Add(l);
    					}
    				}
    				foreach (var c in distinctprod)
    				{
    					if (!collect.Contains(c))
    					{
    						collect.Add(c);
    					}
    				}
    			}
    			List<object> collection = prod.Cast<object>().Concat(prods).ToList();
    			return Json(new
    			{
    				prod = collection,
    				sort = collect,
    				stat = true
    			}, JsonRequestBehavior.AllowGet);
    		}
    		catch (Exception ex)
    		{
    			return Json(new
    			{
    				prod = ex.Message,
    				stat = false
    			}, JsonRequestBehavior.AllowGet);
    		}
    	}

    	public ActionResult newarrivals()
    	{
    		try
    		{
    			List<tbl_Products> hashprod = context.tbl_Products.OrderByDescending((tbl_Products x) => x.pkID).Take(6).ToList();
    			foreach (tbl_Products hashid in hashprod)
    			{
    				byte[] enpr = Encoding.UTF8.GetBytes(hashid.UniqCode.ToString());
    				string encryptedenpr = Convert.ToBase64String(MachineKey.Protect(enpr, "prod"));
    				hashid.ProdHashedID = encryptedenpr;
    			}
    			context.SaveChanges();
    			var prods = (from x in context.tbl_Products
    				where x.Quantity > 0
    				orderby x.pkID descending
    				select new { x.pkID, x.Name, x.MainImage, x.Price, x.Brand, x.Color, x.UniqCode, x.ProdHashedID }).Take(6).ToList();
    			return Json(new
    			{
    				stat = true,
    				most = prods
    			}, JsonRequestBehavior.AllowGet);
    		}
    		catch (Exception ex)
    		{
    			return Json(new
    			{
    				stat = false,
    				most = ex.Message
    			}, JsonRequestBehavior.AllowGet);
    		}
    	}

    	public ActionResult leastremained()
    	{
    		try
    		{
    			List<tbl_Products> hashprod = context.tbl_Products.OrderBy((tbl_Products x) => x.Quantity).Take(6).ToList();
    			foreach (tbl_Products hashid in hashprod)
    			{
    				byte[] enpr = Encoding.UTF8.GetBytes(hashid.UniqCode.ToString());
    				string encryptedenpr = Convert.ToBase64String(MachineKey.Protect(enpr, "prod"));
    				hashid.ProdHashedID = encryptedenpr;
    			}
    			context.SaveChanges();
    			var prods = (from x in context.tbl_Products
    				where x.Quantity > 0
    				orderby x.Quantity
    				select new { x.pkID, x.Name, x.MainImage, x.Price, x.Brand, x.Color, x.UniqCode, x.ProdHashedID }).Take(6).ToList();
    			return Json(new
    			{
    				stat = true,
    				most = prods
    			}, JsonRequestBehavior.AllowGet);
    		}
    		catch (Exception ex)
    		{
    			return Json(new
    			{
    				stat = false,
    				most = ex.Message
    			}, JsonRequestBehavior.AllowGet);
    		}
    	}

    	public ActionResult allbestseller()
    	{
    		try
    		{
    			List<View_Prod> hashview = (from x in context.View_Prod
    				where x.Quantity > 0
    				orderby x.Sold descending
    				select x).DistinctBy((View_Prod x) => x.Categories).Take(6).ToList();
    			List<tbl_Products> mv = context.tbl_Products.Where((tbl_Products x) => x.Quantity > 0).ToList();
    			for (int i = 0; i < hashview.Count; i++)
    			{
    				bool br = true;
    				for (int item = 0; item < mv.Count(); item++)
    				{
    					if (mv[item].pkID == hashview[i].ProductpkID)
    					{
    						byte[] enpr = Encoding.UTF8.GetBytes(mv[item].UniqCode.ToString());
    						string encryptedenpr = Convert.ToBase64String(MachineKey.Protect(enpr, "prod"));
    						mv[item].ProdHashedID = encryptedenpr;
    						context.SaveChanges();
    						if (i == hashview.Count - 1)
    						{
    							br = false;
    						}
    						break;
    					}
    				}
    				if (!br)
    				{
    					break;
    				}
    			}
    			List<IGrouping<int?, View_Prod>> t = (from x in context.View_Prod
    				where x.Quantity > 0
    				orderby x.fkCategory
    				group x by x.fkCategory).ToList();
    			var first = (from x in t[0]
    				orderby x.Sold descending
    				select new { x.Brand, x.ProductpkID, x.ProdHashedID, x.UniqCode, x.Name, x.MainImage, x.Price, x.Color }).Skip(1).Take(6).ToList();
    			for (int i2 = 0; i2 < first.Count; i2++)
    			{
    				bool br2 = true;
    				for (int item2 = 0; item2 < mv.Count(); item2++)
    				{
    					if (mv[item2].pkID == first[i2].ProductpkID)
    					{
    						byte[] enpr2 = Encoding.UTF8.GetBytes(mv[item2].UniqCode.ToString());
    						string encryptedenpr2 = Convert.ToBase64String(MachineKey.Protect(enpr2, "prod"));
    						mv[item2].ProdHashedID = encryptedenpr2;
    						context.SaveChanges();
    						if (i2 == first.Count - 1)
    						{
    							br2 = false;
    						}
    						break;
    					}
    				}
    				if (!br2)
    				{
    					break;
    				}
    			}
    			var second = (from x in t[1]
    				orderby x.Sold descending
    				select new { x.Brand, x.ProductpkID, x.ProdHashedID, x.UniqCode, x.Name, x.MainImage, x.Price, x.Color }).Skip(1).Take(6).ToList();
    			for (int i3 = 0; i3 < second.Count; i3++)
    			{
    				bool br3 = true;
    				for (int item3 = 0; item3 < mv.Count(); item3++)
    				{
    					if (mv[item3].pkID == second[i3].ProductpkID)
    					{
    						byte[] enpr3 = Encoding.UTF8.GetBytes(mv[item3].UniqCode.ToString());
    						string encryptedenpr3 = Convert.ToBase64String(MachineKey.Protect(enpr3, "prod"));
    						mv[item3].ProdHashedID = encryptedenpr3;
    						context.SaveChanges();
    						if (i3 == second.Count - 1)
    						{
    							br3 = false;
    						}
    						break;
    					}
    				}
    				if (!br3)
    				{
    					break;
    				}
    			}
    			var third = (from x in t[2]
    				orderby x.Sold descending
    				select new { x.Brand, x.ProductpkID, x.ProdHashedID, x.UniqCode, x.Name, x.MainImage, x.Price, x.Color }).Skip(1).Take(6).ToList();
    			for (int i4 = 0; i4 < third.Count; i4++)
    			{
    				bool br4 = true;
    				for (int item4 = 0; item4 < mv.Count(); item4++)
    				{
    					if (mv[item4].pkID == third[i4].ProductpkID)
    					{
    						byte[] enpr4 = Encoding.UTF8.GetBytes(mv[item4].UniqCode.ToString());
    						string encryptedenpr4 = Convert.ToBase64String(MachineKey.Protect(enpr4, "prod"));
    						mv[item4].ProdHashedID = encryptedenpr4;
    						context.SaveChanges();
    						if (i4 == third.Count - 1)
    						{
    							br4 = false;
    						}
    						break;
    					}
    				}
    				if (!br4)
    				{
    					break;
    				}
    			}
    			var allbest = (from x in (from x in context.View_Prod
    					where x.Quantity > 0
    					orderby x.Sold descending
    					select x).DistinctBy((View_Prod x) => x.Categories)
    				select new { x.ProductpkID, x.Name, x.MainImage, x.Price, x.Brand, x.Color, x.UniqCode, x.ProdHashedID }).Take(6).ToList();
    			var firstcat = (from x in t[0]
    				orderby x.Sold descending
    				select new { x.Brand, x.ProductpkID, x.ProdHashedID, x.UniqCode, x.Name, x.MainImage, x.Price, x.Color }).Take(6).ToList();
    			var secondcat = (from x in t[1]
    				orderby x.Sold descending
    				select new { x.Brand, x.ProductpkID, x.ProdHashedID, x.UniqCode, x.Name, x.MainImage, x.Price, x.Color }).Take(6).ToList();
    			var thirdcat = (from x in t[2]
    				orderby x.Sold descending
    				select new { x.Brand, x.ProductpkID, x.ProdHashedID, x.UniqCode, x.Name, x.MainImage, x.Price, x.Color }).Take(6).ToList();
    			return Json(new
    			{
    				stat = true,
    				all = allbest,
    				first = firstcat,
    				second = secondcat,
    				third = thirdcat
    			}, JsonRequestBehavior.AllowGet);
    		}
    		catch (Exception ex)
    		{
    			return Json(new
    			{
    				stat = false,
    				most = ex.Message
    			}, JsonRequestBehavior.AllowGet);
    		}
    	}

    	public ActionResult basket(string unique)
    	{
    		try
    		{
    			string[] num = unique.Split(',');
    			int[] myint = Array.ConvertAll(num, (string s) => int.Parse(s));
    			List<tbl_Products> prods = new List<tbl_Products>();
    			List<tbl_Discount> discprods = new List<tbl_Discount>();
    			List<tbl_OffProducts> offprods = new List<tbl_OffProducts>();
    			foreach (int tmp in myint)
    			{
    				tbl_Products prod = context.tbl_Products.Where((tbl_Products x) => x.UniqCode == (int?)tmp && x.Quantity > 0).SingleOrDefault();
    				tbl_Discount discountprod = context.tbl_Discount.Where((tbl_Discount x) => x.ProdUniCode == (int?)tmp && x.DiscQuantity > 0 && x.EndDateTime > DateTime.Now).SingleOrDefault();
    				tbl_OffProducts offprod = context.tbl_OffProducts.Where((tbl_OffProducts x) => x.OffProdCode == (int?)tmp && x.OffQuantity > 0 && (x.OffEndTime > DateTime.Now || x.OffEndTime == null)).SingleOrDefault();
    				if (prod != null)
    				{
    					prods.Add(new tbl_Products
    					{
    						Name = prod.Name,
    						pkID = prod.pkID,
    						MainImage = prod.MainImage,
    						Quantity = prod.Quantity,
    						UniqCode = prod.UniqCode,
    						Price = prod.Price
    					});
    				}
    				if (discountprod != null)
    				{
    					discprods.Add(new tbl_Discount
    					{
    						Name = discountprod.Name,
    						pkID = discountprod.pkID,
    						ProductImage = discountprod.ProductImage,
    						DiscQuantity = discountprod.DiscQuantity,
    						ProdUniCode = discountprod.ProdUniCode,
    						MainPrice = discountprod.MainPrice,
    						LowerPrice = discountprod.LowerPrice
    					});
    				}
    				if (offprod != null)
    				{
    					offprods.Add(new tbl_OffProducts
    					{
    						OffName = offprod.OffName,
    						pkID = offprod.pkID,
    						OffProdImage = offprod.OffProdImage,
    						OffQuantity = offprod.OffQuantity,
    						OffProdCode = offprod.OffProdCode,
    						OffMainPrice = offprod.OffMainPrice,
    						OffLowerPrice = offprod.OffLowerPrice
    					});
    				}
    			}
    			return Json(new
    			{
    				stat = true,
    				prod = prods,
    				discprod = discprods,
    				offprod = offprods
    			}, JsonRequestBehavior.AllowGet);
    		}
    		catch (Exception ex)
    		{
    			return Json(new
    			{
    				stat = false,
    				prod = ex.Message
    			}, JsonRequestBehavior.AllowGet);
    		}
    	}

    	public ActionResult card()
    	{
    		return View();
    	}

    	public ActionResult address()
    	{
    		return View();
    	}

    	public ActionResult Login()
    	{
    		return View();
    	}

    	[HttpPost]
    	[ActionName("SendOTP")]
    	public async Task<ActionResult> SubmitOTPAsync(string phone, int bodyId)
    	{
    		try
    		{
    			Random rndnum = new Random();
    			int num = rndnum.Next(100000, 999999);
    			tbl_Users newotp = context.tbl_Users.Where((tbl_Users x) => x.Phone == phone).SingleOrDefault();
    			if (newotp == null)
    			{
    				tbl_Users nuser = new tbl_Users();
    				nuser.Phone = phone;
    				nuser.OTP = num;
    				context.tbl_Users.Add(nuser);
    				context.SaveChanges();
    			}
    			else
    			{
    				newotp.OTP = num;
    				context.SaveChanges();
    			}
    			string responseString = "";
    			HttpClient client = new HttpClient();
    			try
    			{
    				Dictionary<string, string> values = new Dictionary<string, string>
    				{
    					{ "username", "09031662554" },
    					{ "password", "09LE!" },
    					{
    						"text",
    						num.ToString()
    					},
    					{ "to", phone },
    					{
    						"bodyId",
    						bodyId.ToString()
    					}
    				};
    				FormUrlEncodedContent content = new FormUrlEncodedContent((IEnumerable<KeyValuePair<string, string>>)values);
    				responseString = await (await client.PostAsync("https://rest.payamak-panel.com/api/SendSMS/BaseServiceNumber", (HttpContent)(object)content)).Content.ReadAsStringAsync();
    			}
    			finally
    			{
    				((IDisposable)client)?.Dispose();
    			}
    			Membership.GeneratePassword(6, 0);
    			smsotp smsotp = JsonConvert.DeserializeObject<smsotp>(responseString);
    			return Json(new
    			{
    				stat = true,
    				rec = smsotp
    			}, JsonRequestBehavior.AllowGet);
    		}
    		catch (Exception ex)
    		{
    			return Json(new
    			{
    				stat = false,
    				rec = ex.Message
    			}, JsonRequestBehavior.AllowGet);
    		}
    	}

    	public ActionResult Register(string phone, string code)
    	{
    		try
    		{
    			int statee = 0;
    			tbl_Users user = context.tbl_Users.Where((tbl_Users x) => x.Phone == phone).Single();
    			if (user.OTP == int.Parse(code))
    			{
    				byte[] cookieText = Encoding.UTF8.GetBytes(user.pkID.ToString());
    				string encryptedValue = Convert.ToBase64String(MachineKey.Protect(cookieText, "user"));
    				base.Response.Cookies["login"].Value = encryptedValue;
    				base.Response.Cookies["login"].Expires = DateTime.Now.AddDays(700.0);
    				statee = 1;
    			}
    			else
    			{
    				statee = 2;
    			}
    			return Json(new
    			{
    				stat = true,
    				statee = statee
    			}, JsonRequestBehavior.AllowGet);
    		}
    		catch (Exception ex)
    		{
    			return Json(new
    			{
    				stat = false,
    				statee = ex.Message
    			}, JsonRequestBehavior.AllowGet);
    		}
    	}

    	[ActionName("mapneshan")]
    	public async Task<ActionResult> mapneshanAsync(string lat, string lon)
    	{
    		try
    		{
    			HttpClient client = new HttpClient();
    			string key = "service.256d3de26b7f43fbb7d460eb3b616eb8";
    			client.DefaultRequestHeaders.Accept.Clear();
    			client.DefaultRequestHeaders.Accept.Add(new MediaTypeWithQualityHeaderValue("application/json"));
    			((HttpHeaders)client.DefaultRequestHeaders).TryAddWithoutValidation("Content-Type", "application/x-www-form-urlencoded; charset=utf-8");
    			((HttpHeaders)client.DefaultRequestHeaders).Add("Api-Key", key);
    			string exec = (await client.GetAsync("https://api.neshan.org/v5/reverse?lat=" + lat + "&lng=" + lon)).Content.ReadAsStringAsync().Result;
    			return Json(new
    			{
    				stat = true,
    				exec = exec
    			}, JsonRequestBehavior.AllowGet);
    		}
    		catch (Exception ex)
    		{
    			return Json(new
    			{
    				stat = false,
    				exec = ex.Message
    			}, JsonRequestBehavior.AllowGet);
    		}
    	}

    	public ActionResult checkbasket(string name, string family, string NCode, string postalcode, string province, string city, string town, string street, string elaborate, string basket)
    	{
    		try
    		{
    			if (base.Request.Cookies["login"] == null)
    			{
    				return Json(false, JsonRequestBehavior.AllowGet);
    			}
    			if (base.Request.Cookies["login"].Value == null)
    			{
    				return Json(false, JsonRequestBehavior.AllowGet);
    			}
    			string sa = base.Request.Cookies["login"].Value.Trim().Replace(" ", "+");
    			if (sa.Length % 4 > 0)
    			{
    				sa = sa.PadRight(sa.Length + 4 - sa.Length % 4, '=');
    			}
    			byte[] enbytes = Convert.FromBase64String(sa);
    			byte[] enoutput = MachineKey.Unprotect(enbytes, "user");
    			int userid = int.Parse(Encoding.UTF8.GetString(enoutput));
    			tbl_Users userspecs = context.tbl_Users.Where((tbl_Users x) => x.pkID == userid).Single();
    			userspecs.Name = name;
    			userspecs.Family = family;
    			userspecs.NCode = NCode;
    			userspecs.PostalCode = postalcode;
    			userspecs.Location = province + "،" + city + "،" + town + "،" + street + "،" + elaborate;
    			context.SaveChanges();
    			string[] basket2 = basket.Split(',');
    			int[] basket3 = Array.ConvertAll(basket2, (string s) => int.Parse(s));
    			int price = 0;
    			int tp = 0;
    			string products = "";
    			List<int> listitems = new List<int>();
    			int[] array = basket3;
    			foreach (int item in array)
    			{
    				tbl_Products prod = context.tbl_Products.Where((tbl_Products x) => x.UniqCode == (int?)item && x.Quantity > 0).SingleOrDefault();
    				tbl_Discount discprod = context.tbl_Discount.Where((tbl_Discount x) => x.ProdUniCode == (int?)item && x.DiscQuantity > 0 && x.EndDateTime > DateTime.Now).SingleOrDefault();
    				tbl_OffProducts offprod = context.tbl_OffProducts.Where((tbl_OffProducts x) => x.OffProdCode == (int?)item && x.OffQuantity > 0 && (x.OffEndTime > DateTime.Now || x.OffEndTime == null)).SingleOrDefault();
    				if (prod != null)
    				{
    					tp += prod.Price;
    					products = products + prod.Name + "-";
    					listitems.Add(item);
    					prod.Quantity--;
    					context.SaveChanges();
    				}
    				if (discprod != null)
    				{
    					tp += discprod.LowerPrice;
    					products = products + discprod.Name + "-";
    					listitems.Add(item);
    					discprod.DiscQuantity--;
    					context.SaveChanges();
    				}
    				if (offprod != null)
    				{
    					tp += offprod.OffLowerPrice;
    					products = products + offprod.OffName + "-";
    					listitems.Add(item);
    					offprod.OffQuantity--;
    					context.SaveChanges();
    				}
    			}
    			price = tp;
    			int[] myint = listitems.ToArray();
    			List<tbl_Products> prods = new List<tbl_Products>();
    			List<tbl_Discount> discprods = new List<tbl_Discount>();
    			List<tbl_OffProducts> offprods = new List<tbl_OffProducts>();
    			foreach (int tmp in myint)
    			{
    				tbl_Products prod2 = context.tbl_Products.Where((tbl_Products x) => x.UniqCode == (int?)tmp).SingleOrDefault();
    				tbl_Discount discountprod = context.tbl_Discount.Where((tbl_Discount x) => x.ProdUniCode == (int?)tmp).SingleOrDefault();
    				tbl_OffProducts offprod2 = context.tbl_OffProducts.Where((tbl_OffProducts x) => x.OffProdCode == (int?)tmp).SingleOrDefault();
    				if (prod2 != null)
    				{
    					prods.Add(new tbl_Products
    					{
    						Name = prod2.Name,
    						pkID = prod2.pkID,
    						MainImage = prod2.MainImage,
    						Quantity = prod2.Quantity,
    						UniqCode = prod2.UniqCode,
    						Price = prod2.Price
    					});
    				}
    				if (discountprod != null)
    				{
    					discprods.Add(new tbl_Discount
    					{
    						Name = discountprod.Name,
    						pkID = discountprod.pkID,
    						ProductImage = discountprod.ProductImage,
    						DiscQuantity = discountprod.DiscQuantity,
    						ProdUniCode = discountprod.ProdUniCode,
    						MainPrice = discountprod.MainPrice,
    						LowerPrice = discountprod.LowerPrice
    					});
    				}
    				if (offprod2 != null)
    				{
    					offprods.Add(new tbl_OffProducts
    					{
    						OffName = offprod2.OffName,
    						pkID = offprod2.pkID,
    						OffProdImage = offprod2.OffProdImage,
    						OffQuantity = offprod2.OffQuantity,
    						OffProdCode = offprod2.OffProdCode,
    						OffMainPrice = offprod2.OffMainPrice,
    						OffLowerPrice = offprod2.OffLowerPrice
    					});
    				}
    			}
    			List<tbl_Products> distinctprods = prods.DistinctBy((tbl_Products x) => x.UniqCode).ToList();
    			List<tbl_Discount> distinctdiscprods = discprods.DistinctBy((tbl_Discount x) => x.ProdUniCode).ToList();
    			List<tbl_OffProducts> distinctoffprods = offprods.DistinctBy((tbl_OffProducts x) => x.OffProdCode).ToList();
    			return Json(new
    			{
    				status = true,
    				prod = distinctprods,
    				discprod = distinctdiscprods,
    				offprod = distinctoffprods,
    				newitems = myint,
    				price = price
    			}, JsonRequestBehavior.AllowGet);
    		}
    		catch (Exception ex)
    		{
    			return Json(new
    			{
    				status = false,
    				stat = ex.Message
    			}, JsonRequestBehavior.AllowGet);
    		}
    	}

    	public ActionResult cancelshopping(string basket)
    	{
    		try
    		{
    			string[] basket2 = basket.Split(',');
    			int[] basket3 = Array.ConvertAll(basket2, (string s) => int.Parse(s));
    			int[] array = basket3;
    			foreach (int item in array)
    			{
    				tbl_Products prod = context.tbl_Products.Where((tbl_Products x) => x.UniqCode == (int?)item).SingleOrDefault();
    				tbl_Discount discprod = context.tbl_Discount.Where((tbl_Discount x) => x.ProdUniCode == (int?)item).SingleOrDefault();
    				tbl_OffProducts offprod = context.tbl_OffProducts.Where((tbl_OffProducts x) => x.OffProdCode == (int?)item).SingleOrDefault();
    				if (prod != null)
    				{
    					prod.Quantity++;
    					context.SaveChanges();
    				}
    				if (discprod != null)
    				{
    					discprod.DiscQuantity++;
    					context.SaveChanges();
    				}
    				if (offprod != null)
    				{
    					offprod.OffQuantity++;
    					context.SaveChanges();
    				}
    			}
    			return Json(true, JsonRequestBehavior.AllowGet);
    		}
    		catch (Exception ex)
    		{
    			return Json(ex.Message, JsonRequestBehavior.AllowGet);
    		}
    	}

    	[HttpPost]
    	[ValidateAntiForgeryToken]
    	public ActionResult keepshopping(string basket)
    	{
    		try
    		{
    			string sa = base.Request.Cookies["login"].Value.Trim().Replace(" ", "+");
    			if (sa.Length % 4 > 0)
    			{
    				sa = sa.PadRight(sa.Length + 4 - sa.Length % 4, '=');
    			}
    			byte[] enbytes = Convert.FromBase64String(sa);
    			byte[] enoutput = MachineKey.Unprotect(enbytes, "user");
    			int userid = int.Parse(Encoding.UTF8.GetString(enoutput));
    			string[] basket2 = basket.Split(',');
    			int[] basket3 = Array.ConvertAll(basket2, (string s) => int.Parse(s));
    			int stat = 0;
    			int FacNum = 0;
    			int price = 0;
    			int tp = 0;
    			string products = "";
    			List<int> seclistitems = new List<int>();
    			int[] array = basket3;
    			foreach (int item in array)
    			{
    				tbl_Products prod = context.tbl_Products.Where((tbl_Products x) => x.UniqCode == (int?)item).SingleOrDefault();
    				tbl_Discount discprod = context.tbl_Discount.Where((tbl_Discount x) => x.ProdUniCode == (int?)item).SingleOrDefault();
    				tbl_OffProducts offprod = context.tbl_OffProducts.Where((tbl_OffProducts x) => x.OffProdCode == (int?)item).SingleOrDefault();
    				if (prod != null)
    				{
    					tp += prod.Price;
    					products = products + prod.Name + ",";
    					seclistitems.Add(item);
    				}
    				if (discprod != null)
    				{
    					tp += discprod.LowerPrice;
    					products = products + discprod.Name + ",";
    					seclistitems.Add(item);
    				}
    				if (offprod != null)
    				{
    					tp += offprod.OffLowerPrice;
    					products = products + offprod.OffName + ",";
    					seclistitems.Add(item);
    				}
    			}
    			price = tp;
    			int[] myint = seclistitems.ToArray();
    			tbl_Purchase fn = context.tbl_Purchase.OrderByDescending((tbl_Purchase x) => x.PurchaseDate).FirstOrDefault();
    			tbl_Purchase check = context.tbl_Purchase.Where((tbl_Purchase x) => x.fkUserID == userid && x.status == "پرداخت نشده").FirstOrDefault();
    			if (check != null)
    			{
    				FacNum = check.FactorNum;
    				stat = 1;
    			}
    			else
    			{
    				List<tbl_Purchase> records = new List<tbl_Purchase>();
    				if (fn == null)
    				{
    					FacNum = 1000;
    					tbl_Purchase np = new tbl_Purchase();
    					np.fkUserID = userid;
    					np.PurchaseList = basket;
    					np.status = "پرداخت نشده";
    					np.trackingID = "0";
    					np.transID = "0";
    					np.FactorNum = FacNum;
    					np.PurchaseDate = DateTime.Now;
    					np.PayPrice = price;
    					np.ProductsList = products;
    					records.Add(np);
    					context.tbl_Purchase.AddRange(records);
    					context.SaveChanges();
    					stat = 1;
    				}
    				else
    				{
    					int factnum = fn.FactorNum;
    					FacNum = factnum + 1;
    					tbl_Purchase np2 = new tbl_Purchase();
    					np2.fkUserID = userid;
    					np2.PurchaseList = basket;
    					np2.status = "پرداخت نشده";
    					np2.trackingID = "0";
    					np2.transID = "0";
    					np2.FactorNum = FacNum;
    					np2.PurchaseDate = DateTime.Now;
    					np2.PayPrice = price;
    					np2.ProductsList = products;
    					records.Add(np2);
    					context.tbl_Purchase.AddRange(records);
    					context.SaveChanges();
    					stat = 1;
    				}
    			}
    			return Json(new
    			{
    				status = true,
    				stat = stat,
    				FacNum = FacNum,
    				price = price,
    				newitems = myint
    			}, JsonRequestBehavior.AllowGet);
    		}
    		catch (Exception ex)
    		{
    			return Json(new
    			{
    				status = false,
    				stat = ex.Message
    			}, JsonRequestBehavior.AllowGet);
    		}
    	}

    	public ActionResult buyinglist(string unique)
    	{
    		try
    		{
    			string[] num = unique.Split(',');
    			int[] myint = Array.ConvertAll(num, (string s) => int.Parse(s));
    			List<tbl_Products> prods = new List<tbl_Products>();
    			List<tbl_Discount> discprods = new List<tbl_Discount>();
    			List<tbl_OffProducts> offprods = new List<tbl_OffProducts>();
    			foreach (int tmp in myint)
    			{
    				tbl_Products prod = context.tbl_Products.Where((tbl_Products x) => x.UniqCode == (int?)tmp).SingleOrDefault();
    				tbl_Discount discountprod = context.tbl_Discount.Where((tbl_Discount x) => x.ProdUniCode == (int?)tmp).SingleOrDefault();
    				tbl_OffProducts offprod = context.tbl_OffProducts.Where((tbl_OffProducts x) => x.OffProdCode == (int?)tmp).SingleOrDefault();
    				if (prod != null)
    				{
    					prods.Add(new tbl_Products
    					{
    						Name = prod.Name,
    						pkID = prod.pkID,
    						MainImage = prod.MainImage,
    						Quantity = prod.Quantity,
    						UniqCode = prod.UniqCode,
    						Price = prod.Price
    					});
    				}
    				if (discountprod != null)
    				{
    					discprods.Add(new tbl_Discount
    					{
    						Name = discountprod.Name,
    						pkID = discountprod.pkID,
    						ProductImage = discountprod.ProductImage,
    						DiscQuantity = discountprod.DiscQuantity,
    						ProdUniCode = discountprod.ProdUniCode,
    						MainPrice = discountprod.MainPrice,
    						LowerPrice = discountprod.LowerPrice
    					});
    				}
    				if (offprod != null)
    				{
    					offprods.Add(new tbl_OffProducts
    					{
    						OffName = offprod.OffName,
    						pkID = offprod.pkID,
    						OffProdImage = offprod.OffProdImage,
    						OffQuantity = offprod.OffQuantity,
    						OffProdCode = offprod.OffProdCode,
    						OffMainPrice = offprod.OffMainPrice,
    						OffLowerPrice = offprod.OffLowerPrice
    					});
    				}
    			}
    			return Json(new
    			{
    				stat = true,
    				prod = prods,
    				discprod = discprods,
    				offprod = offprods
    			}, JsonRequestBehavior.AllowGet);
    		}
    		catch (Exception ex)
    		{
    			return Json(new
    			{
    				stat = false,
    				prod = ex.Message
    			}, JsonRequestBehavior.AllowGet);
    		}
    	}

    	public ActionResult buyer(int userid, string basket)
    	{
    		try
    		{
    			string[] basket2 = basket.Split(',');
    			int[] basket3 = Array.ConvertAll(basket2, (string s) => int.Parse(s));
    			int[] array = basket3;
    			foreach (int item in array)
    			{
    				tbl_Products prod = context.tbl_Products.Where((tbl_Products x) => x.UniqCode == (int?)item).SingleOrDefault();
    				tbl_Discount discprod = context.tbl_Discount.Where((tbl_Discount x) => x.ProdUniCode == (int?)item).SingleOrDefault();
    				tbl_OffProducts offprod = context.tbl_OffProducts.Where((tbl_OffProducts x) => x.OffProdCode == (int?)item).SingleOrDefault();
    				if (prod != null)
    				{
    					prod.Sold++;
    					context.SaveChanges();
    				}
    				if (discprod != null)
    				{
    					discprod.DiscountSold++;
    					context.SaveChanges();
    				}
    				if (offprod != null)
    				{
    					offprod.OffSold++;
    					context.SaveChanges();
    				}
    			}
    			var user = (from x in context.tbl_Users
    				where x.pkID == userid
    				select new { x.pkID, x.Name, x.Family, x.Phone, x.NCode, x.PostalCode, x.Location }).ToList();
    			return Json(new
    			{
    				stat = true,
    				user = user[0]
    			}, JsonRequestBehavior.AllowGet);
    		}
    		catch (Exception ex)
    		{
    			return Json(new
    			{
    				stat = false,
    				user = ex.Message
    			}, JsonRequestBehavior.AllowGet);
    		}
    	}

    	public ActionResult chglang(string lang)
    	{
    		Thread.CurrentThread.CurrentCulture = CultureInfo.CreateSpecificCulture(lang);
    		Thread.CurrentThread.CurrentUICulture = new CultureInfo(lang);
    		base.Response.Cookies["lang"].Value = lang;
    		base.Response.Cookies["lang"].Expires = DateTime.Now.AddDays(700.0);
    		return RedirectToAction("Index");
    	}

    	public ActionResult getname()
    	{
    		try
    		{
    			string sa = base.Request.Cookies["login"].Value.Trim().Replace(" ", "+");
    			if (sa.Length % 4 > 0)
    			{
    				sa = sa.PadRight(sa.Length + 4 - sa.Length % 4, '=');
    			}
    			byte[] enbytes = Convert.FromBase64String(sa);
    			byte[] enoutput = MachineKey.Unprotect(enbytes, "user");
    			int userid = int.Parse(Encoding.UTF8.GetString(enoutput));
    			var userr = (from x in context.tbl_Users
    				where x.pkID == userid
    				select new { x.pkID, x.Phone, x.Name, x.Family, x.NCode }).ToList();
    			return Json(new
    			{
    				stat = true,
    				user = userr[0]
    			}, JsonRequestBehavior.AllowGet);
    		}
    		catch (Exception ex)
    		{
    			return Json(new
    			{
    				stat = false,
    				user = ex.Message
    			}, JsonRequestBehavior.AllowGet);
    		}
    	}

    	public void Logout()
    	{
    		base.Response.Cookies["login"].Expires = DateTime.Now.AddDays(-1.0);
    		base.Response.Redirect("/Home/Index");
    	}

    	public string dl()
    	{
    		if (base.Request.Cookies["lang"] != null)
    		{
    			if (base.Request.Cookies["lang"].Value != null)
    			{
    				return base.Request.Cookies["lang"].Value;
    			}
    			return "Fa";
    		}
    		return "Fa";
    	}

    	[ActionName("mostview")]
    	public async Task<ActionResult> mostviewAsync()
    	{
    		try
    		{
    			List<tbl_Products> coll = context.tbl_Products.ToList();
    			for (int i = 0; i < coll.Count(); i++)
    			{
    				coll[i].SeenNumber = 0;
    				context.SaveChanges();
    			}
    			Console.WriteLine("hi");
    			string propertyId = "414010928";
    			string path = "assets\\task\\pageviewsaccess-36c9107b9047.json";
    			string AppPath = Path.GetDirectoryName(Assembly.GetExecutingAssembly().GetName().CodeBase);
    			AppPath = AppPath.Replace("file:\\", "");
    			AppPath = Path.Combine(AppPath, path);
    			string read = System.IO.File.ReadAllText(AppPath);
    			GoogleCredential.FromJson(read);
    			BetaAnalyticsDataClient client = new BetaAnalyticsDataClientBuilder
    			{
    				JsonCredentials = read
    			}.Build();
    			FilterExpression dimensionfilter = new FilterExpression
    			{
    				Filter = new Google.Analytics.Data.V1Beta.Filter
    				{
    					FieldName = "pageTitle",
    					StringFilter = new Google.Analytics.Data.V1Beta.Filter.Types.StringFilter
    					{
    						CaseSensitive = false,
    						MatchType = Google.Analytics.Data.V1Beta.Filter.Types.StringFilter.Types.MatchType.Contains,
    						Value = "code"
    					}
    				}
    			};
    			RunReportRequest request = new RunReportRequest
    			{
    				Property = "properties/" + propertyId,
    				Dimensions = 
    				{
    					new Dimension
    					{
    						Name = "pageTitle"
    					}
    				},
    				Metrics = 
    				{
    					new Metric
    					{
    						Name = "activeUsers"
    					}
    				},
    				DateRanges = 
    				{
    					new DateRange
    					{
    						StartDate = "30daysAgo",
    						EndDate = "today"
    					}
    				},
    				DimensionFilter = dimensionfilter
    			};
    			RunReportResponse response = await client.RunReportAsync(request);
    			List<tbl_Products> mv = context.tbl_Products.ToList();
    			Console.WriteLine("Report result:");
    			for (int j = 0; j < response.Rows.Count; j++)
    			{
    				bool br = true;
    				string[] hash = response.Rows[j].DimensionValues[0].Value.Split('=');
    				string hashed = hash[1];
    				Console.WriteLine("{0}, {1}", response.Rows[j].DimensionValues[0].Value, response.Rows[j].MetricValues[0].Value);
    				for (int item = 0; item < mv.Count(); item++)
    				{
    					if (mv[item].UniqCode == int.Parse(hashed))
    					{
    						mv[item].SeenNumber = int.Parse(response.Rows[j].MetricValues[0].Value);
    						context.SaveChanges();
    						if (j == response.Rows.Count - 1)
    						{
    							br = false;
    						}
    						break;
    					}
    				}
    				if (!br)
    				{
    					break;
    				}
    			}
    			List<tbl_Products> mostviewed = (from x in context.tbl_Products
    				where x.Quantity > 0
    				orderby x.SeenNumber descending
    				select x).Take(6).ToList();
    			foreach (tbl_Products hashid in mostviewed)
    			{
    				byte[] enpr = Encoding.UTF8.GetBytes(hashid.UniqCode.ToString());
    				string encryptedenpr = Convert.ToBase64String(MachineKey.Protect(enpr, "prod"));
    				hashid.ProdHashedID = encryptedenpr;
    			}
    			context.SaveChanges();
    			var most = (from x in context.tbl_Products
    				where x.Quantity > 0
    				orderby x.SeenNumber descending
    				select new { x.pkID, x.Name, x.MainImage, x.Price, x.UniqCode, x.Brand, x.Color, x.ProdHashedID }).Take(6).ToList();
    			return Json(new
    			{
    				most = most,
    				stat = true
    			}, JsonRequestBehavior.AllowGet);
    		}
    		catch (Exception ex)
    		{
    			return Json(new
    			{
    				most = ex.Message,
    				stat = false
    			}, JsonRequestBehavior.AllowGet);
    		}
    	}
    }
}
